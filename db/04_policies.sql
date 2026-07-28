
alter table public.profiles         enable row level security;
alter table public.elders           enable row level security;
alter table public.tasks            enable row level security;
alter table public.emergency_alerts enable row level security;
alter table public.notifications    enable row level security;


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


drop policy if exists elders_owner_all on public.elders;
create policy elders_owner_all on public.elders
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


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
