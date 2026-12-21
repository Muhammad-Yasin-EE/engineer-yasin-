-- Production rollout phase 1: additive expansion only; no existing client policies revoked.
BEGIN;
create table if not exists public.portal_content_items (
  id text primary key,
  item jsonb,
  deleted boolean not null default false,
  created_at timestamptz not null default now(),
  constraint portal_content_valid check (deleted or item is not null)
);
alter table public.portal_content_items enable row level security;
revoke all on public.portal_content_items from anon, authenticated;
grant select, insert, update, delete on public.portal_content_items to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portal-images', 'portal-images', true, 4194304, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- Avoid exposing other users' private profile fields or recursively querying the profiles policy.
create or replace function public.is_portal_admin()
returns boolean language sql stable security definer
set search_path = ''
as $$ select exists(select 1 from public.profiles where id = (select auth.uid()) and is_admin is true) $$;
revoke all on function public.is_portal_admin() from public;
grant execute on function public.is_portal_admin() to anon, authenticated, service_role;
create or replace function public.guard_profile_entitlements()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if (select auth.role()) in ('authenticated', 'anon')
     and not (select public.is_portal_admin()) then
    if new.id is distinct from old.id or new.is_admin is distinct from old.is_admin
       or new.ai_credits is distinct from old.ai_credits
       or new.premium_plan is distinct from old.premium_plan
       or new.premium_expiry is distinct from old.premium_expiry
       or new.email is distinct from old.email then
      raise exception 'Profile entitlement fields are managed by the portal';
    end if;
  end if;
  return new;
end;
$$;
alter table public.user_scores add column if not exists attempt_id uuid;
alter table public.user_scores add column if not exists practice_key text;
alter table public.user_scores add column if not exists quiz_title text;
alter table public.user_scores alter column quiz_id drop not null;
create unique index if not exists user_scores_attempt_id_unique on public.user_scores(attempt_id) where attempt_id is not null;
-- Original scores schema calculates percentage from score and total_questions.
-- Support databases where total_questions was added separately.
alter table public.user_scores add column if not exists total_questions integer;
-- Historical deployments may calculate percentage in SQL or use a plain numeric field.
create or replace function public.portal_score_percentage()
returns trigger language plpgsql set search_path = ''
as $$
begin
  if new.total_questions > 0 then
    new.percentage := round(100.0 * new.score / new.total_questions, 2);
  end if;
  return new;
end;
$$;
do $$
begin
  if exists(select 1 from information_schema.columns where table_schema='public' and table_name='user_scores' and column_name='percentage' and is_generated='NEVER') then
    drop trigger if exists portal_score_percentage on public.user_scores;
    create trigger portal_score_percentage before insert or update on public.user_scores for each row execute function public.portal_score_percentage();
  end if;
end;
$$;
-- Public leaderboard exposes only non-identifying display information, not profile email/phone/birthday.
create or replace function public.portal_leaderboard()
returns table (id uuid, candidate text, quiz_title text, percentage numeric, time_taken_seconds integer)
language sql stable security definer set search_path = ''
as $$
  select s.id, coalesce(nullif(split_part(p.name, ' ', 1), ''), 'Candidate'),
    coalesce(s.quiz_title, q.title, 'Practice test'), s.percentage::numeric, s.time_taken_seconds
  from public.user_scores s
  left join public.profiles p on p.id = s.user_id
  left join public.quizzes q on q.id::text = s.quiz_id::text
  order by s.percentage desc nulls last, s.time_taken_seconds asc nulls last
  limit 50
$$;
revoke all on function public.portal_leaderboard() from public;
grant execute on function public.portal_leaderboard() to anon, authenticated;
-- Orders and their item rows are written atomically by the validated server action.
create or replace function public.create_portal_order(
  buyer uuid, total numeric, method text, reference text, proof text, lines jsonb
) returns uuid language plpgsql security definer set search_path = ''
as $$
declare result uuid;
begin
  if buyer is null or total <= 0 or jsonb_typeof(lines) <> 'array' or jsonb_array_length(lines) < 1 then
    raise exception 'Invalid order';
  end if;
  perform pg_advisory_xact_lock(hashtextextended(method || ':' || lower(trim(reference)), 0));
  if exists(select 1 from public.orders where payment_method=method and lower(trim(transaction_ref))=lower(trim(reference)) and status <> 'rejected') then
    raise exception 'This payment reference is already recorded';
  end if;
  insert into public.orders (user_id,total_price,status,payment_method,transaction_ref,proof_image_url)
  values (buyer,total,'payment_submitted',method,reference,proof) returning id into result;
  insert into public.order_items(order_id,item_id,price)
  select result, line.item_id, line.price from jsonb_to_recordset(lines) as line(item_id uuid, price numeric);
  return result;
end;
$$;
revoke all on function public.create_portal_order(uuid,numeric,text,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.create_portal_order(uuid,numeric,text,text,text,jsonb) to service_role;
-- Verify the receipt in the bank/wallet independently before invoking this.
-- Grant book/service purchases and change status in one database transaction.
create or replace function public.verify_portal_order(target_order uuid)
returns boolean language plpgsql security definer set search_path = ''
as $$
declare current_order public.orders%rowtype;
begin
  select * into current_order from public.orders where id=target_order for update;
  if not found then raise exception 'Order not found'; end if;
  if current_order.status = 'verified' then return false; end if;
  if current_order.status <> 'payment_submitted' then raise exception 'Order is not ready for verification'; end if;
  if not exists(select 1 from public.order_items where order_id=target_order) then raise exception 'Order has no items'; end if;
  if exists(select 1 from public.order_items oi where oi.order_id=target_order
    and not exists(select 1 from public.items i where i.id=oi.item_id)
    and not exists(select 1 from public.quizzes q where q.id=oi.item_id)) then
    raise exception 'Order contains an unavailable resource';
  end if;
  if current_order.total_price is distinct from (select sum(price) from public.order_items where order_id=target_order) then
    raise exception 'Order total does not match its lines';
  end if;
  insert into public.purchases(user_id,item_id,order_id)
    select current_order.user_id, oi.item_id, target_order
    from public.order_items oi join public.items i on i.id=oi.item_id
    where oi.order_id=target_order
    on conflict(user_id,item_id) do nothing;
  update public.orders set status='verified',updated_at=now() where id=target_order;
  return true;
end;
$$;
revoke all on function public.verify_portal_order(uuid) from public, anon, authenticated;
grant execute on function public.verify_portal_order(uuid) to service_role;
-- Paid database quizzes use verified order entitlement rather than purchases,
-- because purchases.item_id references the catalog items table.
create or replace function public.can_access_portal_quiz(target_quiz uuid)
returns boolean language sql stable security definer set search_path=''
as $$
select exists(select 1 from public.quizzes q where q.id=target_quiz and (
  q.is_paid is not true or public.is_portal_admin() or exists(
    select 1 from public.orders o join public.order_items oi on oi.order_id=o.id
    where o.user_id=(select auth.uid()) and o.status='verified' and oi.item_id=q.id
  )
));
$$;
revoke all on function public.can_access_portal_quiz(uuid) from public;
grant execute on function public.can_access_portal_quiz(uuid) to anon, authenticated, service_role;

COMMIT;
