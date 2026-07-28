-- ElderAssist — registration trigger
--
-- Fires once per new account and creates the matching profiles row.
-- Without it a registered user has no role, and the row-level security
-- policies that call app_role() fall through to nothing.

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();
