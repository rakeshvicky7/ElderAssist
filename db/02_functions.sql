
create or replace function public.app_role()
returns text
language sql
stable
security definer
set search_path to 'public'
as $function$
  select role from public.profiles where id = auth.uid();
$function$;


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
