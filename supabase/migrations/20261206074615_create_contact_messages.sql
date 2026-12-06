/*
# Create contact_messages table

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - sender's name
  - `email` (text, not null) - sender's email address
  - `message` (text, not null) - message body
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` so visitors of the public portfolio can submit the contact form.
- Insert-only policy: visitors can submit messages, but nobody through the public API can read them (only the site owner via service role).
- No SELECT/UPDATE/DELETE grants for anon/authenticated — messages stay private.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, message) ON contact_messages TO anon, authenticated;
GRANT SELECT, DELETE ON contact_messages TO service_role;

DROP POLICY IF EXISTS "anyone_can_submit_message" ON contact_messages;

CREATE POLICY "anyone_can_submit_message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);
