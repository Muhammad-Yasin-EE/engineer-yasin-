-- ENGINEER YASIN v2: additive, non-destructive migration. Review existing policies first.
begin;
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
drop policy if exists "Allow public read for profiles" on public.profiles;
drop policy if exists "Allow individual update" on public.profiles;
drop policy if exists "Portal profiles private read" on public.profiles;
drop policy if exists "Portal profiles authorized update" on public.profiles;
create policy "Portal profiles private read" on public.profiles for select
using (id = (select auth.uid()) or (select public.is_portal_admin()));
create policy "Portal profiles authorized update" on public.profiles for update
using (id = (select auth.uid()) or (select public.is_portal_admin()))
with check (id = (select auth.uid()) or (select public.is_portal_admin()));

-- RLS alone does not prevent owners changing fields such as is_admin/credits.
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
drop trigger if exists guard_profile_entitlements on public.profiles;
create trigger guard_profile_entitlements before update on public.profiles
for each row execute function public.guard_profile_entitlements();
-- The review API validates a verified purchase before writing a review.
revoke insert on public.reviews from anon, authenticated;
commit;
