-- Phase 2: only after updated production frontend is deployed. Restricts legacy write/read paths.
BEGIN;
drop policy if exists "Allow public read for profiles" on public.profiles;
drop policy if exists "Allow individual update" on public.profiles;
drop policy if exists "Portal profiles private read" on public.profiles;
drop policy if exists "Portal profiles authorized update" on public.profiles;
create policy "Portal profiles private read" on public.profiles for select
using (id = (select auth.uid()) or (select public.is_portal_admin()));
create policy "Portal profiles authorized update" on public.profiles for update
using (id = (select auth.uid()) or (select public.is_portal_admin()))
with check (id = (select auth.uid()) or (select public.is_portal_admin()));

drop trigger if exists guard_profile_entitlements on public.profiles;
create trigger guard_profile_entitlements before update on public.profiles
for each row execute function public.guard_profile_entitlements();
-- The review API validates a verified purchase before writing a review.
revoke insert on public.reviews from anon, authenticated;
-- Server computes scores; clients cannot write arbitrary scores after deployment.
revoke insert, update, delete on public.user_scores from anon, authenticated;
-- Per-user score history stays private; the leaderboard RPC exposes limited fields.
drop policy if exists "Anyone can view high scores" on public.user_scores;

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


drop policy if exists "Allow public read for quiz_questions" on public.quiz_questions;
drop policy if exists "Anyone can read quiz_questions" on public.quiz_questions;
drop policy if exists "Portal authorized quiz question read" on public.quiz_questions;
create policy "Portal authorized quiz question read" on public.quiz_questions for select
using (public.can_access_portal_quiz(quiz_id));

COMMIT;
