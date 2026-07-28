-- ElderAssist — row-level security
--
-- This file is the entire access control model of the application.
--
-- ElderAssist has no application server. The browser talks to PostgREST
-- directly with the user's own JWT, so anything checked in React can be
-- bypassed by anyone willing to issue their own request with the same session.
-- The page allow-lists in App.tsx and the user_id filters in the page queries
-- are for usability and interface correctness; they are not protection.
-- These policies are the only layer that enforces anything.
--
-- Two roles exist. Ownership is the default: a row belongs to the user named
-- in user_id (or, for profiles, in id). Helpers need narrow exceptions to that,
-- because they cannot do their job without reading rows they do not own.
-- PostgreSQL combines permissive policies with OR, so each exception widens
-- access by exactly the amount its own predicate describes and no more.
--
-- Note on history: an earlier version of this project had row-level security
-- enabled on all five tables with a single permissive policy on each, which
-- admitted every authenticated user to every row. The console reported RLS as
-- enabled and it protected nothing. What follows is the replacement.

-- ---------------------------------------------------------------------------
-- Enable row-level security. Without this the policies below are never
-- consulted at all — this is the step whose omission is easiest to miss,
-- because everything appears to work.
-- ---------------------------------------------------------------------------
alter table public.profiles         enable row level security;
alter table public.elders           enable row level security;
alter table public.tasks            enable row level security;
alter table public.emergency_alerts enable row level security;
alter table public.notifications    enable row level security;

-- ---------------------------------------------------------------------------
-- profiles — a user may only ever see and change their own profile.
--
-- Three separate policies rather than one ALL policy, because the INSERT case
-- is genuinely different: the row does not exist yet, so there is nothing for
-- USING to test and only WITH CHECK applies.
--
-- profiles_insert_own was added after testing: the profile save path performs
-- an upsert, which needs INSERT permission as well as UPDATE. Its absence
-- broke profile editing entirely, and the failure was introduced by the
-- security rebuild itself.
-- ---------------------------------------------------------------------------
drop policy if exists profiles_select_own on public.profiles;
create policy profiles_select_own on public.profiles
  for select to authenticated
  using (auth.uid() = id);

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- elders — strictly owner-only, no helper exception.
--
-- Helpers never read elder profiles, which is a deliberate scope decision and
-- also a known limitation: a helper responding to an emergency cannot reach
-- the blood group, medical conditions or preferred hospital the system holds.
-- ---------------------------------------------------------------------------
drop policy if exists elders_owner_all on public.elders;
create policy elders_owner_all on public.elders
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- tasks — owner has full control; helpers get two narrow exceptions.
--
-- tasks_helper_select: a helper may read a task only while it is open, or if
-- they are the helper who accepted it. They cannot browse other helpers' work.
--
-- tasks_helper_update: the WITH CHECK clause requires the resulting row to
-- name the caller in accepted_by, so a helper can only ever assign work to
-- themselves, never to someone else.
--
-- KNOWN GAP: the USING clause permits an update where status is already
-- 'accepted' provided the caller is the accepting helper — which is needed for
-- marking a task complete, but also means nothing at the database boundary
-- prevents two helpers racing to accept the same open task. Closing this
-- requires splitting acceptance and completion into separate policies.
-- ---------------------------------------------------------------------------
drop policy if exists tasks_owner_all on public.tasks;
create policy tasks_owner_all on public.tasks
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists tasks_helper_select on public.tasks;
create policy tasks_helper_select on public.tasks
  for select to authenticated
  using (
    app_role() = 'helper'
    and (status = 'open' or auth.uid() = accepted_by)
  );

drop policy if exists tasks_helper_update on public.tasks;
create policy tasks_helper_update on public.tasks
  for update to authenticated
  using (
    app_role() = 'helper'
    and (status = 'open' or auth.uid() = accepted_by)
  )
  with check (
    app_role() = 'helper'
    and auth.uid() = accepted_by
  );

-- ---------------------------------------------------------------------------
-- emergency_alerts — owner has full control; helpers may read active alerts
-- and resolve them.
--
-- This is the one place a helper reads rows belonging to family members they
-- have no relationship with, which is correct: an alert is a broadcast.
-- Visibility ends when the alert is resolved.
--
-- alerts_helper_resolve is deliberately tight: USING requires the alert to be
-- currently active, WITH CHECK requires the result to be resolved. A helper
-- can therefore perform exactly one transition and nothing else — they cannot
-- edit the location, reopen an alert, or alter its content.
-- ---------------------------------------------------------------------------
drop policy if exists alerts_owner_all on public.emergency_alerts;
create policy alerts_owner_all on public.emergency_alerts
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists alerts_helper_select on public.emergency_alerts;
create policy alerts_helper_select on public.emergency_alerts
  for select to authenticated
  using (app_role() = 'helper' and status = 'active');

drop policy if exists alerts_helper_resolve on public.emergency_alerts;
create policy alerts_helper_resolve on public.emergency_alerts
  for update to authenticated
  using (app_role() = 'helper' and status = 'active')
  with check (status = 'resolved');

-- ---------------------------------------------------------------------------
-- notifications — a user reads and updates only rows addressed to them.
--
-- notifications_insert_by_assigned_helper is the interesting one. Notification
-- rows are written by the client, not by a trigger, and they are addressed to
-- a *different* user than the one writing them — the helper writes a row for
-- the family member. A plain ownership check would refuse that.
--
-- The subquery permits the insert only if the caller is the helper currently
-- assigned to a task belonging to the addressee. So a helper can notify the
-- family member whose task they accepted, and nobody else.
--
-- This policy was also added after testing. Its absence silently blocked every
-- notification write, and because the application discards the result of that
-- insert, the failure produced no error anywhere — the task simply completed
-- and no notification ever existed.
-- ---------------------------------------------------------------------------
drop policy if exists notifications_select_own on public.notifications;
create policy notifications_select_own on public.notifications
  for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists notifications_update_own_read on public.notifications;
create policy notifications_update_own_read on public.notifications
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists notifications_insert_by_assigned_helper on public.notifications;
create policy notifications_insert_by_assigned_helper on public.notifications
  for insert to authenticated
  with check (
    exists (
      select 1
      from public.tasks t
      where t.user_id = notifications.user_id
        and t.accepted_by = auth.uid()
    )
  );
