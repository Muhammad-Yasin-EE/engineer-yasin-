create table if not exists public.learning_feedback (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  section text not null check(section in ('learn','ebooks','study-practice','scholarships')),
  category text not null check(category in ('Content accuracy','Website experience','Suggestion','Other')),
  rating smallint not null check(rating between 1 and 5),
  message text not null default '' check(char_length(message)<=500),
  reviewed boolean not null default false
);
alter table public.learning_feedback enable row level security;
revoke all on table public.learning_feedback from public,anon,authenticated;
grant select,insert,update on table public.learning_feedback to service_role;
create index if not exists learning_feedback_recent_idx on public.learning_feedback(created_at desc);
create index if not exists learning_feedback_reviewed_idx on public.learning_feedback(reviewed,created_at desc);
create or replace function public.submit_learning_feedback(p_section text,p_category text,p_rating smallint,p_message text)
returns boolean language plpgsql security invoker set search_path = pg_catalog,public as $$
begin
  if p_section is null or p_section not in ('learn','ebooks','study-practice','scholarships')
    or p_category is null or p_category not in ('Content accuracy','Website experience','Suggestion','Other')
    or p_rating is null or p_rating<1 or p_rating>5
    or p_message is null or char_length(p_message)>500 then return false; end if;
  perform pg_advisory_xact_lock(60437219);
  if (select count(*) from public.learning_feedback where created_at>=date_trunc('day',now(),'UTC'))>=150 then return false; end if;
  insert into public.learning_feedback(section,category,rating,message) values(p_section,p_category,p_rating,p_message);
  return true;
end;
$$;
revoke all on function public.submit_learning_feedback(text,text,smallint,text) from public,anon,authenticated;
grant execute on function public.submit_learning_feedback(text,text,smallint,text) to service_role;
