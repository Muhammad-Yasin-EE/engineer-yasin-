-- Additive ISSB enrollment catalog and entitlements. No existing account or free practice is removed.
begin;
create table if not exists public.issb_plans (
 id uuid primary key, code text not null unique, title text not null,
 price numeric(10,2) not null check(price>0), duration_days integer check(duration_days in (7,30)),
 scopes text[] not null check(cardinality(scopes)>0 and scopes <@ array['psychology','gto','deputy']::text[]),
 active boolean not null default true
);
alter table public.issb_plans enable row level security;
revoke all on public.issb_plans from public,anon,authenticated;
grant select on public.issb_plans to anon,authenticated;
grant all on public.issb_plans to service_role;
drop policy if exists "ISSB plan catalog read" on public.issb_plans;
create policy "ISSB plan catalog read" on public.issb_plans for select to anon,authenticated using (true);
insert into public.issb_plans(id,code,title,price,duration_days,scopes) values
('5da6c100-7dce-4eb7-8d50-000000000001','weekly','Weekly Pass',550,7,array['psychology','gto','deputy']),
('5da6c100-7dce-4eb7-8d50-000000000002','monthly','Monthly Pro',1600,30,array['psychology','gto','deputy']),
('5da6c100-7dce-4eb7-8d50-000000000003','psychology','Psychology Coaching',2500,null,array['psychology']),
('5da6c100-7dce-4eb7-8d50-000000000004','gto','GTO Tasks Coaching',3500,null,array['gto']),
('5da6c100-7dce-4eb7-8d50-000000000005','deputy','Deputy President Interview Prep',2000,null,array['deputy']),
('5da6c100-7dce-4eb7-8d50-000000000006','complete','Complete ISSB Premium Prep',7500,null,array['psychology','gto','deputy'])
on conflict(id) do nothing;

create table if not exists public.issb_entitlements (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 order_id uuid not null references public.orders(id) on delete restrict, plan_id uuid not null references public.issb_plans(id),
 activated_at timestamptz not null default now(), expires_at timestamptz, revoked_at timestamptz,
 unique(order_id, plan_id), check(expires_at is null or expires_at>activated_at)
);
create index if not exists issb_entitlements_owner_idx on public.issb_entitlements(user_id,expires_at);
alter table public.issb_entitlements enable row level security;
revoke all on public.issb_entitlements from public,anon,authenticated;
grant select on public.issb_entitlements to authenticated;
grant all on public.issb_entitlements to service_role;
drop policy if exists "ISSB entitlement owner or admin read" on public.issb_entitlements;
create policy "ISSB entitlement owner or admin read" on public.issb_entitlements for select to authenticated
using(user_id=(select auth.uid()) or (select public.is_portal_admin()));

create table if not exists public.issb_premium_reports (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade,
 scope text not null check(scope in ('psychology','gto','deputy')), pack_id text not null,
 report jsonb not null, score numeric not null check(score between 0 and 10),
 created_at timestamptz not null default now()
);
create index if not exists issb_premium_reports_owner_idx on public.issb_premium_reports(user_id,created_at desc);
alter table public.issb_premium_reports enable row level security;
revoke all on public.issb_premium_reports from public,anon,authenticated;
grant select on public.issb_premium_reports to authenticated;
grant all on public.issb_premium_reports to service_role;
drop policy if exists "ISSB report owner read" on public.issb_premium_reports;
create policy "ISSB report owner read" on public.issb_premium_reports for select to authenticated using(user_id=(select auth.uid()));

-- The service routes pass only an authenticated user id. Legacy grants retain their existing expiry.
create or replace function public.issb_current_scopes(target_user uuid)
returns text[] language sql stable security invoker set search_path='' as $$
 select coalesce(array_agg(distinct scope),'{}'::text[]) from (
 select unnest(p.scopes) as scope from public.issb_entitlements e join public.issb_plans p on p.id=e.plan_id
 join public.orders o on o.id=e.order_id
 where e.user_id=target_user and o.user_id=target_user and o.status='verified' and e.revoked_at is null and (e.expires_at is null or e.expires_at>now())
 union all
 select unnest(array['psychology','gto','deputy']::text[]) from public.profiles p
 where p.id=target_user and (p.is_admin is true or (p.premium_plan in ('weekly','monthly') and p.premium_expiry>now()))
 ) s;
$$;
revoke all on function public.issb_current_scopes(uuid) from public,anon,authenticated;
grant execute on function public.issb_current_scopes(uuid) to service_role;

-- Preserve existing catalog and quiz verification. Lock the buyer to serialize renewals.
create or replace function public.verify_portal_order(target_order uuid)
returns boolean language plpgsql security definer set search_path='' as $$
declare current_order public.orders%rowtype; plan_row record; base_expiry timestamptz; legacy_expiry timestamptz;
begin
 select * into current_order from public.orders where id=target_order for update;
 if not found then raise exception 'Order not found'; end if;
 if current_order.status='verified' then return false; end if;
 if current_order.status<>'payment_submitted' then raise exception 'Order is not ready for verification'; end if;
 if not exists(select 1 from public.order_items where order_id=target_order) then raise exception 'Order has no items'; end if;
 if exists(select 1 from public.order_items oi where oi.order_id=target_order
   and not exists(select 1 from public.items i where i.id=oi.item_id)
   and not exists(select 1 from public.quizzes q where q.id=oi.item_id)
   and not exists(select 1 from public.issb_plans p where p.id=oi.item_id)) then raise exception 'Order contains an unavailable resource'; end if;
 if current_order.total_price is distinct from(select sum(price) from public.order_items where order_id=target_order) then raise exception 'Order total does not match its lines'; end if;
 if exists(select 1 from public.order_items oi join public.issb_plans p on p.id=oi.item_id where oi.order_id=target_order and oi.price is distinct from p.price) then raise exception 'ISSB plan price mismatch; review receipt'; end if;
 perform pg_advisory_xact_lock(hashtextextended('issb-buyer:'||current_order.user_id::text,0));
 for plan_row in select distinct p.* from public.order_items oi join public.issb_plans p on p.id=oi.item_id where oi.order_id=target_order order by p.duration_days nulls last,p.id loop
   base_expiry := null;
   if plan_row.duration_days is not null then
     select max(e.expires_at) into base_expiry from public.issb_entitlements e join public.orders o on o.id=e.order_id
       join public.issb_plans p on p.id=e.plan_id where e.user_id=current_order.user_id and p.duration_days is not null
       and e.revoked_at is null and o.status='verified';
     select case when premium_plan in ('weekly','monthly') then premium_expiry else null end into legacy_expiry from public.profiles where id=current_order.user_id;
     base_expiry := greatest(now(),base_expiry,legacy_expiry) + make_interval(days=>plan_row.duration_days);
   end if;
   insert into public.issb_entitlements(user_id,order_id,plan_id,expires_at)
   values(current_order.user_id,target_order,plan_row.id,base_expiry) on conflict(order_id,plan_id) do nothing;
 end loop;
 insert into public.purchases(user_id,item_id,order_id) select current_order.user_id,oi.item_id,target_order
 from public.order_items oi join public.items i on i.id=oi.item_id where oi.order_id=target_order on conflict(user_id,item_id) do nothing;
 update public.orders set status='verified',updated_at=now() where id=target_order;
 return true;
end; $$;
revoke all on function public.verify_portal_order(uuid) from public,anon,authenticated;
grant execute on function public.verify_portal_order(uuid) to service_role;

-- Reports are scored by the server; cap writes without a paid AI provider.
create or replace function public.save_issb_premium_report(target_user uuid, target_scope text, target_pack text, result jsonb, result_score numeric)
returns uuid language plpgsql security invoker set search_path='' as $$
declare new_id uuid;
begin
 perform pg_advisory_xact_lock(hashtextextended('issb-buyer:'||target_user::text,0));
 if not (target_scope=any(public.issb_current_scopes(target_user))) then raise exception 'ISSB access expired or not purchased'; end if;
 if (select count(*) from public.issb_premium_reports where user_id=target_user and created_at>now()-interval '24 hours')>=30 then raise exception 'Daily report limit reached'; end if;
 if result_score is null or result_score<0 or result_score>10 or jsonb_typeof(result)<>'object' or length(result::text)>30000 or length(target_pack)>100 then raise exception 'Invalid report'; end if;
 insert into public.issb_premium_reports(user_id,scope,pack_id,report,score) values(target_user,target_scope,target_pack,result,result_score) returning id into new_id;
 return new_id;
end; $$;
revoke all on function public.save_issb_premium_report(uuid,text,text,jsonb,numeric) from public,anon,authenticated;
grant execute on function public.save_issb_premium_report(uuid,text,text,jsonb,numeric) to service_role;

-- Revocation is explicit; preserve the financial transaction and report history.
create or replace function public.revoke_issb_order(target_order uuid)
returns integer language plpgsql security invoker set search_path='' as $$
declare count_changed integer; buyer uuid;
begin
 select user_id into buyer from public.orders where id=target_order and status='verified';
 if buyer is null then raise exception 'Verified order not found'; end if;
 perform pg_advisory_xact_lock(hashtextextended('issb-buyer:'||buyer::text,0));
 update public.issb_entitlements set revoked_at=now() where order_id=target_order and revoked_at is null;
 get diagnostics count_changed=row_count;return count_changed;
end;$$;
revoke all on function public.revoke_issb_order(uuid) from public,anon,authenticated;
grant execute on function public.revoke_issb_order(uuid) to service_role;
commit;
