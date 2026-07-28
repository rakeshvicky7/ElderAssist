-- ElderAssist — demonstration data
--
-- HOW TO USE THIS FILE
--
-- Accounts cannot be created from SQL, because Supabase Auth hashes passwords
-- and issues identities through its own service. So register these five
-- accounts through the running application first, then run this file. It looks
-- each account up by email and attaches the data to it.
--
--   FAMILY MEMBERS
--     priya.sharma@elderassist.demo    password  Demo@1234    Bengaluru
--     arjun.mehta@elderassist.demo     password  Demo@1234    Pune
--
--   HELPERS
--     rahul.verma@elderassist.demo     password  Demo@1234    Bengaluru
--     sneha.kulkarni@elderassist.demo  password  Demo@1234    Pune
--     imran.qureshi@elderassist.demo   password  Demo@1234    Bengaluru
--
-- Running this file twice will duplicate the rows. To start again:
--   delete from public.notifications;
--   delete from public.tasks;
--   delete from public.emergency_alerts;
--   delete from public.elders;

do $$
declare
  priya  uuid;
  arjun  uuid;
  rahul  uuid;
  sneha  uuid;
  imran  uuid;
begin

  select id into priya from auth.users where email = 'priya.sharma@elderassist.demo';
  select id into arjun from auth.users where email = 'arjun.mehta@elderassist.demo';
  select id into rahul from auth.users where email = 'rahul.verma@elderassist.demo';
  select id into sneha from auth.users where email = 'sneha.kulkarni@elderassist.demo';
  select id into imran from auth.users where email = 'imran.qureshi@elderassist.demo';

  if priya is null or arjun is null or rahul is null then
    raise exception
      'Demo accounts not found. Register them through the application first — see the header of this file.';
  end if;

  -- Make sure the roles are right even if a profile row was created by hand.
  update public.profiles set role = 'family_member', city = 'Bengaluru' where id = priya;
  update public.profiles set role = 'family_member', city = 'Pune'      where id = arjun;
  update public.profiles set role = 'helper',        city = 'Bengaluru' where id = rahul;
  update public.profiles set role = 'helper',        city = 'Pune'      where id = sneha;
  update public.profiles set role = 'helper',        city = 'Bengaluru' where id = imran;

  -- -------------------------------------------------------------------------
  -- Elder profiles
  -- -------------------------------------------------------------------------
  insert into public.elders
    (user_id, full_name, age, blood_group, medical_conditions, emergency_contact, address, preferred_hospital)
  values
    (priya, 'Lakshmi Sharma', '72', 'B+',
     'Type 2 diabetes, hypertension. Takes Metformin 500mg twice daily.',
     '+91 98450 11223',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
     'Apollo Hospital, Bannerghatta Road'),

    (priya, 'Ramesh Sharma', '76', 'O+',
     'Recovering from knee replacement (March 2026). Uses a walking stick.',
     '+91 98450 11223',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
     'Apollo Hospital, Bannerghatta Road'),

    (arjun, 'Sunanda Mehta', '69', 'A-',
     'Mild arthritis. Independent but cannot lift heavy items.',
     '+91 97654 33445',
     'Flat 302, Shivneri Apartments, Kothrud, Pune 411038',
     'Deenanath Mangeshkar Hospital'),

    (arjun, 'Vikram Mehta', '74', 'AB+',
     'Cataract surgery scheduled June 2026. Cannot drive.',
     '+91 97654 33445',
     'Flat 302, Shivneri Apartments, Kothrud, Pune 411038',
     'Deenanath Mangeshkar Hospital');

  -- -------------------------------------------------------------------------
  -- Completed tasks — these give the dashboards a history to summarise
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, accepted_by,
     created_at, accepted_at, completed_at)
  values
    ('Collect monthly diabetes medication',
     'Medical Assistance',
     'Prescription is ready for collection at Apollo Pharmacy, Jayanagar 4th Block. Please collect and hand over to my mother at the flat. She will pay nothing — the bill is settled.',
     'Jayanagar, Bengaluru', '250', 'completed', priya, rahul,
     now() - interval '18 days', now() - interval '18 days' + interval '40 minutes', now() - interval '17 days'),

    ('Accompany father to orthopaedic follow-up',
     'Medical Assistance',
     'Appointment at 11:00 at Apollo, Bannerghatta Road. He walks slowly and needs someone to manage the queue and bring him home by cab.',
     'Jayanagar to Bannerghatta Road, Bengaluru', '900', 'completed', priya, rahul,
     now() - interval '12 days', now() - interval '12 days' + interval '2 hours', now() - interval '11 days'),

    ('Repair leaking kitchen tap',
     'Home Maintenance',
     'The mixer tap under the kitchen sink has been dripping for a week. Needs a plumber with basic tools. Building watchman can let you in.',
     'Kothrud, Pune', '600', 'completed', arjun, sneha,
     now() - interval '9 days', now() - interval '9 days' + interval '5 hours', now() - interval '8 days'),

    ('Collect cataract pre-operative reports',
     'Medical Assistance',
     'Reports ready at Deenanath Mangeshkar Hospital records counter. Ask for Vikram Mehta, appointment reference DM-2026-4471.',
     'Erandwane, Pune', '300', 'completed', arjun, sneha,
     now() - interval '6 days', now() - interval '6 days' + interval '1 hour', now() - interval '6 days');

  -- -------------------------------------------------------------------------
  -- Accepted tasks — currently in progress
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, accepted_by,
     created_at, accepted_at)
  values
    ('Service the ceiling fan in the bedroom',
     'Home Maintenance',
     'Fan is making a grinding noise on the middle speed. My mother is nervous about it. Needs an electrician to look at the bearing or replace the regulator.',
     'Jayanagar, Bengaluru', '750', 'accepted', priya, imran,
     now() - interval '2 days', now() - interval '2 days' + interval '3 hours'),

    ('Weekly grocery run from Dorabjee''s',
     'Home Maintenance',
     'List will be sent on WhatsApp. Approximately eight items, mostly staples. My mother cannot carry the bags up to the second floor.',
     'Kothrud, Pune', '400', 'accepted', arjun, sneha,
     now() - interval '1 day', now() - interval '20 hours');

  -- -------------------------------------------------------------------------
  -- Open tasks — these are what a helper sees on Available Tasks
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, created_at)
  values
    ('Accompany mother to diabetes review appointment',
     'Medical Assistance',
     'Appointment Thursday 10:30 at Apollo, Bannerghatta Road. She needs someone to manage registration and sit with her. Cab fare is included in the budget.',
     'Jayanagar, Bengaluru', '1000', 'open', priya, now() - interval '6 hours'),

    ('Fix the bathroom door latch',
     'Home Maintenance',
     'The latch sticks and my father has been shut in twice. This one matters more than the amount suggests — please treat it as urgent.',
     'Jayanagar, Bengaluru', '450', 'open', priya, now() - interval '4 hours'),

    ('Collect blood test reports from the lab',
     'Medical Assistance',
     'Reports ready at Thyrocare collection centre, Jayanagar. Photograph them and send on WhatsApp, then hand the originals to my mother.',
     'Jayanagar, Bengaluru', '200', 'open', priya, now() - interval '2 hours'),

    ('Replace tube light in the living room',
     'Home Maintenance',
     'The fitting is high and neither of my parents should be on a stool. Tube light is already bought and kept on the dining table.',
     'Kothrud, Pune', '300', 'open', arjun, now() - interval '5 hours'),

    ('Accompany father to cataract pre-admission',
     'Medical Assistance',
     'Deenanath Mangeshkar Hospital, Monday 09:00. Roughly three hours including paperwork. He cannot read the forms without his glasses replaced.',
     'Erandwane, Pune', '1200', 'open', arjun, now() - interval '3 hours'),

    ('Service the water purifier',
     'Home Maintenance',
     'Filter change is overdue by two months. Any technician familiar with Kent purifiers. Please carry a spare filter.',
     'Kothrud, Pune', '850', 'open', arjun, now() - interval '1 hour');

  -- -------------------------------------------------------------------------
  -- Emergency alerts — one active, one already resolved
  -- -------------------------------------------------------------------------
  insert into public.emergency_alerts
    (user_id, elder_name, emergency_type, location, status, created_at)
  values
    (priya, 'Lakshmi Sharma', 'Sudden dizziness — needs someone to check on her',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011', 'active', now() - interval '25 minutes'),

    (arjun, 'Vikram Mehta', 'Fall in the bathroom — no injury, but needs help getting up',
     'Flat 302, Shivneri Apartments, Kothrud, Pune 411038', 'resolved', now() - interval '4 days');

  -- -------------------------------------------------------------------------
  -- Notifications
  -- These mirror what the application itself writes: they are addressed to the
  -- family member who posted the task, never to the helper who performed it.
  -- That asymmetry is a known gap, not a seeding oversight.
  -- -------------------------------------------------------------------------
  insert into public.notifications (user_id, message, read, created_at)
  values
    (priya, 'Your task "Collect monthly diabetes medication" has been accepted.',  true,  now() - interval '18 days'),
    (priya, 'Your task "Collect monthly diabetes medication" has been completed.', true,  now() - interval '17 days'),
    (priya, 'Your task "Accompany father to orthopaedic follow-up" has been completed.', true, now() - interval '11 days'),
    (priya, 'Your task "Service the ceiling fan in the bedroom" has been accepted.', false, now() - interval '2 days'),
    (arjun, 'Your task "Repair leaking kitchen tap" has been completed.',  true,  now() - interval '8 days'),
    (arjun, 'Your task "Weekly grocery run from Dorabjee''s" has been accepted.', false, now() - interval '20 hours');

  raise notice 'Seed complete: 4 elders, 12 tasks, 2 alerts, 6 notifications.';

end $$;
