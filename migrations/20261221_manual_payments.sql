-- Requires the existing orders/order_items schema. Keeps the current manual wallet checkout.
begin;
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
revoke insert on public.orders, public.order_items from anon, authenticated;
-- A client must never be able to generate its own paid-resource entitlement.
revoke insert, update, delete on public.purchases from anon, authenticated;
drop policy if exists "Users can insert their own purchases" on public.purchases;
-- Receipts contain private transaction details; only owners/admins can read.
update storage.buckets set public=false, file_size_limit=4194304,
  allowed_mime_types=array['image/jpeg','image/png','image/webp']
where id='payment-proofs';
drop policy if exists "Allow users to upload payment proofs" on storage.objects;
create policy "Allow users to upload payment proofs" on storage.objects for insert
to authenticated with check (bucket_id='payment-proofs' and (storage.foldername(name))[1]=(select auth.uid())::text);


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
drop policy if exists "Allow public read for quiz_questions" on public.quiz_questions;
drop policy if exists "Anyone can read quiz_questions" on public.quiz_questions;
drop policy if exists "Portal authorized quiz question read" on public.quiz_questions;
create policy "Portal authorized quiz question read" on public.quiz_questions for select
using (public.can_access_portal_quiz(quiz_id));
commit;
