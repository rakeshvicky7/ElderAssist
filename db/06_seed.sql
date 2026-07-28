-- ElderAssist — demonstration data
--
-- Populates the two evaluation accounts so that the application can be used
-- immediately, without the evaluator having to register or create any data.
--
--   FAMILY MEMBER   rakesh@gmail.com    password: rakesh
--   HELPER          chethan@gmail.com   password: chethan
--   Application     https://elderassists.netlify.app
--
-- Both accounts must exist before this file is run. Accounts cannot be created
-- from SQL, because Supabase Auth hashes passwords and issues identities
-- through its own service; register them through the application if they are
-- not already present.
--
-- To see the property that distinguishes this system — an action by one role
-- becoming visible to the other — open the two accounts in separate browser
-- sessions (one ordinary window, one incognito). A single browser profile
-- cannot hold both.
--
-- Re-running this file duplicates rows. To reset:
--   delete from public.notifications;
--   delete from public.tasks;
--   delete from public.emergency_alerts;
--   delete from public.elders;

do $$
declare
  fam uuid;   -- rakesh@gmail.com  — family member
  hlp uuid;   -- chethan@gmail.com — helper
begin

  select id into fam from auth.users where email = 'rakesh@gmail.com';
  select id into hlp from auth.users where email = 'chethan@gmail.com';

  if fam is null or hlp is null then
    raise exception
      'Evaluation accounts not found. Register rakesh@gmail.com and chethan@gmail.com through the application first.';
  end if;

  -- The seed depends on these roles being correct: the row-level security
  -- policies read the role from profiles via app_role(), so a helper with the
  -- wrong role would see no open tasks at all.
  update public.profiles
     set role = 'family_member', full_name = 'Rakesh Ranjan Vejendla', city = 'Bengaluru'
   where id = fam;

  update public.profiles
     set role = 'helper', full_name = 'Chethan Kumar', city = 'Bengaluru'
   where id = hlp;

  -- -------------------------------------------------------------------------
  -- Elder profiles
  -- -------------------------------------------------------------------------
  insert into public.elders
    (user_id, full_name, age, blood_group, medical_conditions, emergency_contact, address, preferred_hospital)
  values
    (fam, 'Lakshmi Vejendla', '72', 'B+',
     'Type 2 diabetes and hypertension. Metformin 500mg twice daily, Amlodipine 5mg in the morning.',
     '+91 98450 11223',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
     'Apollo Hospital, Bannerghatta Road'),

    (fam, 'Ramesh Vejendla', '76', 'O+',
     'Recovering from knee replacement surgery (March 2026). Walks with a stick, cannot manage stairs unaided.',
     '+91 98450 11223',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011',
     'Apollo Hospital, Bannerghatta Road'),

    (fam, 'Sunanda Rao', '69', 'A-',
     'Mild arthritis in both hands. Independent, but cannot lift or carry heavy items.',
     '+91 97654 33445',
     '22, 8th Main, Malleshwaram, Bengaluru 560003',
     'Manipal Hospital, Malleshwaram');

  -- -------------------------------------------------------------------------
  -- Completed tasks — give both dashboards a history to summarise
  -- (earnings and completion rate for the helper, spend for the family member)
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, accepted_by,
     created_at, accepted_at, completed_at)
  values
    ('Collect monthly diabetes medication',
     'Medical Assistance',
     'Prescription is ready at Apollo Pharmacy, Jayanagar 4th Block. Please collect and hand it to my mother at the flat. The bill is already settled — nothing to pay.',
     'Jayanagar, Bengaluru', '250', 'completed', fam, hlp,
     now() - interval '18 days', now() - interval '18 days' + interval '40 minutes', now() - interval '17 days'),

    ('Accompany father to orthopaedic follow-up',
     'Medical Assistance',
     'Appointment at 11:00 at Apollo, Bannerghatta Road. He walks slowly and needs someone to manage the queue and bring him home by cab.',
     'Jayanagar to Bannerghatta Road, Bengaluru', '900', 'completed', fam, hlp,
     now() - interval '12 days', now() - interval '12 days' + interval '2 hours', now() - interval '11 days'),

    ('Repair leaking kitchen tap',
     'Home Maintenance',
     'The mixer tap under the kitchen sink has been dripping for a week. Needs a plumber with basic tools. The watchman can let you in.',
     'Malleshwaram, Bengaluru', '600', 'completed', fam, hlp,
     now() - interval '9 days', now() - interval '9 days' + interval '5 hours', now() - interval '8 days');

  -- -------------------------------------------------------------------------
  -- Accepted task — currently in progress, visible on both dashboards
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, accepted_by,
     created_at, accepted_at)
  values
    ('Service the ceiling fan in the bedroom',
     'Home Maintenance',
     'The fan makes a grinding noise on the middle speed and my mother is nervous about using it. Needs an electrician to check the bearing or replace the regulator.',
     'Jayanagar, Bengaluru', '750', 'accepted', fam, hlp,
     now() - interval '2 days', now() - interval '2 days' + interval '3 hours');

  -- -------------------------------------------------------------------------
  -- Open tasks — what the helper account sees on Available Tasks.
  -- Spread across categories and budgets so search, category filter and budget
  -- sort all have something to act on.
  -- -------------------------------------------------------------------------
  insert into public.tasks
    (title, category, description, location, budget, status, user_id, created_at)
  values
    ('Accompany mother to diabetes review appointment',
     'Medical Assistance',
     'Appointment Thursday 10:30 at Apollo, Bannerghatta Road. She needs someone to handle registration and sit with her through the consultation. Cab fare is included in the budget.',
     'Jayanagar, Bengaluru', '1000', 'open', fam, now() - interval '6 hours'),

    ('Fix the bathroom door latch',
     'Home Maintenance',
     'The latch sticks and my father has been shut in twice. This matters more than the amount suggests — please treat it as urgent.',
     'Jayanagar, Bengaluru', '450', 'open', fam, now() - interval '4 hours'),

    ('Collect blood test reports from the lab',
     'Medical Assistance',
     'Reports are ready at the Thyrocare collection centre, Jayanagar. Please photograph them and send them on WhatsApp, then hand the originals to my mother.',
     'Jayanagar, Bengaluru', '200', 'open', fam, now() - interval '3 hours'),

    ('Replace tube light in the living room',
     'Home Maintenance',
     'The fitting is high and neither of my parents should be standing on a stool. The replacement tube is already bought and left on the dining table.',
     'Malleshwaram, Bengaluru', '300', 'open', fam, now() - interval '2 hours'),

    ('Service the water purifier',
     'Home Maintenance',
     'The filter change is two months overdue. Any technician familiar with Kent purifiers. Please bring a spare filter.',
     'Malleshwaram, Bengaluru', '850', 'open', fam, now() - interval '90 minutes'),

    ('Weekly grocery collection',
     'Home Maintenance',
     'The list will be sent on WhatsApp — roughly eight items, mostly staples. My mother cannot carry the bags up to the second floor.',
     'Jayanagar, Bengaluru', '400', 'open', fam, now() - interval '45 minutes');

  -- -------------------------------------------------------------------------
  -- Emergency alerts — one active (visible to the helper), one already resolved
  -- -------------------------------------------------------------------------
  insert into public.emergency_alerts
    (user_id, elder_name, emergency_type, location, status, created_at)
  values
    (fam, 'Lakshmi Vejendla',
     'Sudden dizziness — someone needs to check on her and call me',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011', 'active',
     now() - interval '25 minutes'),

    (fam, 'Ramesh Vejendla',
     'Fall in the bathroom — no injury, but he needs help getting up',
     '14, 3rd Cross, Jayanagar 4th Block, Bengaluru 560011', 'resolved',
     now() - interval '4 days');

  -- -------------------------------------------------------------------------
  -- Notifications
  -- These mirror exactly what the application itself writes: every row is
  -- addressed to the family member who posted the task, never to the helper
  -- who performed it. That asymmetry is a known gap in the delivered system,
  -- not an oversight in this seed file.
  -- -------------------------------------------------------------------------
  insert into public.notifications (user_id, message, read, created_at)
  values
    (fam, 'Your task "Collect monthly diabetes medication" has been accepted.',       true,  now() - interval '18 days'),
    (fam, 'Your task "Collect monthly diabetes medication" has been completed.',      true,  now() - interval '17 days'),
    (fam, 'Your task "Accompany father to orthopaedic follow-up" has been accepted.', true,  now() - interval '12 days'),
    (fam, 'Your task "Accompany father to orthopaedic follow-up" has been completed.',true,  now() - interval '11 days'),
    (fam, 'Your task "Repair leaking kitchen tap" has been completed.',               true,  now() - interval '8 days'),
    (fam, 'Your task "Service the ceiling fan in the bedroom" has been accepted.',    false, now() - interval '2 days');

  raise notice 'Seed complete: 3 elder profiles, 10 tasks (3 completed, 1 accepted, 6 open), 2 alerts, 6 notifications.';

end $$;
