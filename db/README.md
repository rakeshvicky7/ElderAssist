# Database

Everything ElderAssist keeps in PostgreSQL, in the order it has to be applied.

Until these files existed, the schema lived only in the Supabase console. That
meant a fresh project could not be provisioned from this repository, and — more
seriously — that a material part of the system's behaviour sat outside version
control, outside code review, and outside anything the build could check.
Three separate defects found during testing had their cause in this directory's
contents rather than in `src/`.

## Applying to a new Supabase project

Open the SQL editor and run each file in order:

| # | File | What it does |
|---|---|---|
| 1 | `01_schema.sql` | Five tables, foreign keys to `auth.users`, indexes |
| 2 | `02_functions.sql` | `app_role()` and `handle_new_user()` |
| 3 | `03_trigger.sql` | Creates a `profiles` row on registration |
| 4 | `04_policies.sql` | Enables row-level security; 13 policies |
| 5 | `05_realtime.sql` | Publishes `public.tasks` for change events |
| 6 | `06_seed.sql` | Demonstration data — read its header first |
| 7 | `07_platform_upgrade.sql` | The commercial platform: extra columns, `wallet_transactions`, wider realtime, rating trigger |

Steps 1–5 and 7 are safe to re-run. Step 6 is not: it will duplicate rows.

## 07_platform_upgrade.sql

This is the file that turns the dissertation schema into the platform schema. It
is **idempotent and purely additive** — every statement is `if not exists`,
`add column if not exists` or a `drop … / create …` pair — so it can be applied
to a project already carrying data without dropping anything.

What it does:

- **`profiles`** — `avatar_url`, `bio`, `languages`, `verification_status`
  (constrained to `unverified` / `pending` / `verified` / `suspended`), `rating`,
  `completed_count`; plus a policy letting any authenticated user read the public
  parts of a profile, so a family can see who accepted their request.
- **`tasks`** — `scheduled_for`, `priority`, `elder_id`, `cancelled_at`,
  `completion_note`, `completion_photo_url`, `final_amount`, `rating`, `review`,
  `recurrence`; a status check constraint covering the full six-state lifecycle;
  a priority check; and a rating range check.
- **`elders`** — `photo_url`, `medications`, `mobility`, `languages`.
- **`notifications`** — `kind`, `task_id`, and an index on `(user_id, read)`.
- **`emergency_alerts`** — `resolved_at`, `resolved_by`, `notes`, `elder_id`.
- **`wallet_transactions`** — new table and two owner-scoped RLS policies.
- **Realtime** — adds `notifications` and `emergency_alerts` to the
  `supabase_realtime` publication, which is what removes the prototype's
  "you must refresh to see a new alert" limitation.
- **`refresh_helper_stats()`** — an `after update` trigger on `tasks` that keeps
  each partner's `rating` and `completed_count` accurate without an extra round
  trip from the client.

The application detects an un-migrated database and degrades rather than
failing: the care wallet says the table is missing, and profile writes retry
with only the original columns.

## Storage

One bucket, `task-images`, holds photographs attached to requests. Create it in
Storage → New bucket.

It is currently **public**, which means any uploaded image can be retrieved by
anyone holding its URL. Given that the same database holds elderly people's
addresses, medical conditions and emergency contacts, this is a real weakness
rather than a cosmetic one. Closing it requires making the bucket private,
adding an upload policy restricting content types, and changing the client from
`getPublicUrl()` to `createSignedUrl()`.

## Evaluation accounts

`06_seed.sql` populates the two accounts below so the application can be used
immediately, with no registration and no data entry.

| Role | Email | Password |
|---|---|---|
| Family member | `rakesh@gmail.com` | `rakesh` |
| Helper | `chethan@gmail.com` | `chethan` |

Application: <https://elderassists.netlify.app>

Both accounts must already exist before the seed runs — Supabase Auth hashes
passwords and issues identities through its own service, so accounts cannot be
created from SQL.

To see the property that distinguishes this system — an action by one role
becoming visible to the other — open the two accounts in separate browser
sessions (one ordinary window, one incognito). A single browser profile cannot
hold both.

After seeding, the family member account holds 3 elder profiles, 10 requests
(3 completed, 1 in progress, 6 open) and 6 notifications; the helper account
sees the 6 open requests, 1 accepted request, 3 completed, and 1 active
emergency alert.

## Known gaps recorded in these files

- `budget` and `age` are stored as `text`, so the dashboard parses strings
  before totalling and an age can be entered as `47/F`.
- `emergency_alerts.elder_name` is free text, not a foreign key to `elders`, so
  a helper responding to an alert cannot reach the medical details the system
  already holds.
- `emergency_alerts` is not in the realtime publication, so alerts do not reach
  an already-open helper view.
- Nothing at the database boundary prevents two helpers accepting the same open
  task; see the note in `04_policies.sql`.
- No automated backup is configured.
