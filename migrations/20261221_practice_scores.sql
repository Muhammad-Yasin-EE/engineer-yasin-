-- Apply after portal_security.sql and after checking current user_scores columns and constraints.
-- Retains historical UUID scores and adds support for deterministic practice exams.
begin;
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
-- Server computes scores; clients cannot write arbitrary scores after deployment.
revoke insert, update, delete on public.user_scores from anon, authenticated;
-- Per-user score history stays private; the leaderboard RPC exposes limited fields.
drop policy if exists "Anyone can view high scores" on public.user_scores;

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
commit;
