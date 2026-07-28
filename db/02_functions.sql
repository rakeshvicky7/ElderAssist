-- ElderAssist — database functions

-- ---------------------------------------------------------------------------
-- app_role()
-- Returns the role of the calling user, read from public.profiles.
--
-- SECURITY DEFINER is required here, not optional. The row-level security
-- policies on tasks and emergency_alerts call this function to decide whether
-- the caller is a helper. If the function ran with the caller's own privileges
-- it would re-enter row-level security on profiles while already evaluating a
-- policy, and recurse. SECURITY DEFINER makes it run as the owner, which
-- bypasses that and terminates.
--
-- STABLE tells the planner the result cannot change within a statement, so it
-- is evaluated once per query rather than once per row.
--
-- search_path is pinned to 'public' so the function cannot be tricked into
-- resolving `profiles` against an attacker-controlled schema.
-- ---------------------------------------------------------------------------
create or replace function public.app_role()
returns text
language sql
stable
security definer
set search_path to 'public'
as $function$
  select role from public.profiles where id = auth.uid();
$function$;

-- ---------------------------------------------------------------------------
-- handle_new_user()
-- Creates the profiles row for a newly registered account.
--
-- The values come from raw_user_meta_data, which the registration form
-- populates through options.data at sign-up, so they are available the moment
-- the auth user exists.
--
-- This matters more than it looks: app_role() reads from profiles, so a user
-- with no profiles row resolves to a null role and silently loses every helper
-- access exception. `on conflict do nothing` keeps the trigger idempotent.
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  insert into public.profiles (id, full_name, phone, city, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'phone',
    new.raw_user_meta_data ->> 'city',
    coalesce(new.raw_user_meta_data ->> 'role', 'family_member')
  )
  on conflict (id) do nothing;
  return new;
end;
$function$;
