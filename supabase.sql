-- Run once in Supabase > SQL Editor. One row holds one task, note, course, etc.
create table public.student_records (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  record_key text not null,
  content jsonb,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, record_key)
);
-- Row Level Security: each student can only reach their own rows
alter table public.student_records enable row level security;
revoke all on public.student_records from anon, authenticated;
grant select, insert, update on public.student_records to authenticated;
create policy "read own" on public.student_records for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "add own" on public.student_records for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "change own" on public.student_records for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
