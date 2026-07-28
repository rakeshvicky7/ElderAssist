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

Steps 1–5 are safe to re-run. Step 6 is not: it will duplicate rows.

## Storage

One bucket, `task-images`, holds photographs attached to requests. Create it in
Storage → New bucket.

It is currently **public**, which means any uploaded image can be retrieved by
anyone holding its URL. Given that the same database holds elderly people's
addresses, medical conditions and emergency contacts, this is a real weakness
rather than a cosmetic one. Closing it requires making the bucket private,
adding an upload policy restricting content types, and changing the client from
`getPublicUrl()` to `createSignedUrl()`.

## Demonstration accounts

`06_seed.sql` attaches its data to five accounts, which must be registered
through the running application first — Supabase Auth hashes passwords and
issues identities through its own service, so accounts cannot be created from
SQL. Register these, then run the seed:

| Email | Password | Role | City |
|---|---|---|---|
| priya.sharma@elderassist.demo | `Demo@1234` | Family member | Bengaluru |
| arjun.mehta@elderassist.demo | `Demo@1234` | Family member | Pune |
| rahul.verma@elderassist.demo | `Demo@1234` | Helper | Bengaluru |
| sneha.kulkarni@elderassist.demo | `Demo@1234` | Helper | Pune |
| imran.qureshi@elderassist.demo | `Demo@1234` | Helper | Bengaluru |

To see the property that distinguishes this system — an action by one role
becoming visible to the other — open a family member and a helper in two
separate browser sessions (one ordinary window, one incognito). A single
browser profile cannot hold both.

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
