-- ElderAssist — realtime publication
--
-- A client subscription is not sufficient on its own. PostgreSQL only emits
-- change events for tables belonging to the supabase_realtime publication. If
-- a table is absent, .subscribe() still succeeds and then receives nothing —
-- silently, with no error anywhere.
--
-- That is exactly what happened during the first test cycle of this project:
-- the publication was empty, the subscriptions were correctly written, and
-- five test results recorded realtime propagation that could not have
-- occurred. What had actually been observed was pages refetching on mount.
--
-- public.tasks is published. public.emergency_alerts is not, which is why
-- alerts do not reach an already-open helper view until the page is refreshed.
-- Adding it here would be half the fix; EmergencyPage would also need to open
-- a channel, which it currently does not.

alter publication supabase_realtime add table public.tasks;

-- Outstanding work — both lines below are required together, neither alone:
-- alter publication supabase_realtime add table public.emergency_alerts;
-- (and a channel subscription in src/pages/EmergencyPage.tsx)

-- Verify what is actually published:
--   select tablename from pg_publication_tables where pubname = 'supabase_realtime';
