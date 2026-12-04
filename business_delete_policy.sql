-- Allow owners to delete their own businesses (and related rows)
-- Run in Supabase → SQL Editor

alter table public.businesses enable row level security;

drop policy if exists "owners delete businesses" on public.businesses;
create policy "owners delete businesses" on public.businesses
  for delete to authenticated
  using (user_id = auth.uid());

-- Gallery cleanup by owner
alter table public.gallery enable row level security;
drop policy if exists "owners delete gallery" on public.gallery;
create policy "owners delete gallery" on public.gallery
  for delete to authenticated
  using (
    business_id in (select id from public.businesses where user_id = auth.uid())
  );

-- Profile events cleanup (if table exists)
do $$
begin
  if exists (select 1 from information_schema.tables where table_schema = 'public' and table_name = 'profile_events') then
    execute 'alter table public.profile_events enable row level security';
    execute 'drop policy if exists "owners delete events" on public.profile_events';
    execute 'create policy "owners delete events" on public.profile_events for delete to authenticated using (business_id in (select id from public.businesses where user_id = auth.uid()))';
  end if;
end $$;
