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
  perform pg_advisory_xact_lock(hashtextextended(buyer::text || ':' || method || ':' || reference, 0));
  if exists(select 1 from public.orders where user_id=buyer and payment_method=method and transaction_ref=reference and status <> 'rejected') then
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
commit;
