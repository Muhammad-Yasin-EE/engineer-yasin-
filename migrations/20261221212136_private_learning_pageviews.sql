create table if not exists public.learning_pageviews (
 day date not null default (timezone('UTC', now())::date),
 section text not null check (section in ('learn','ebooks','study-practice')),
 views integer not null default 0 check (views between 0 and 100000),
 primary key (day,section)
);
alter table public.learning_pageviews enable row level security;
revoke all on table public.learning_pageviews from public, anon, authenticated;
grant select, insert, update on table public.learning_pageviews to service_role;
create or replace function public.record_learning_pageview(p_section text) returns void language sql security invoker set search_path = '' as $$
  insert into public.learning_pageviews(day,section,views)
  select timezone('UTC',now())::date,p_section,1 where p_section in ('learn','ebooks','study-practice')
  on conflict(day,section) do update set views=least(public.learning_pageviews.views+1,100000);
$$;
revoke all on function public.record_learning_pageview(text) from public,anon,authenticated;
grant execute on function public.record_learning_pageview(text) to service_role;
