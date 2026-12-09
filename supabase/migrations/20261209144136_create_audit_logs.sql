/*
# Create audit_logs table for admin activity tracking

## Overview
Replaces the placeholder "Audit Logs" tab in the admin dashboard with a real,
database-backed activity log. Every admin action performed through the admin
portal (verifying users, flagging users, creating/editing/deleting news and
projects, posting project updates) is recorded here and shown in the dashboard.

## New Tables

1. **audit_logs**
   - `id` (uuid, primary key, auto-generated)
   - `actor_id` (uuid, nullable, references auth.users ON DELETE SET NULL) —
     the signed-in admin who performed the action
   - `actor_label` (text, not null, default 'Admin') — display name or email
     of the actor, kept as plain text so the log survives account deletion
   - `action` (text, not null) — e.g. 'verify_user', 'create_news', 'update_project'
   - `entity` (text, not null) — e.g. 'indigene', 'news', 'project', 'project_update'
   - `entity_label` (text, not null) — human-readable label of the affected record
     (name or title), safe to display and immune to record deletion
   - `details` (text, nullable) — optional extra context
   - `created_at` (timestamptz, default now())

## Security Changes (RLS)

- RLS enabled on `audit_logs`.
- SELECT restricted to admins only (via the existing `is_current_user_admin()`
  SECURITY DEFINER function).
- INSERT restricted to authenticated admins only, so only admins can write logs.
- No UPDATE/DELETE policies: audit entries are immutable through the Data API.
- Grants: SELECT + INSERT to `authenticated` only.

## Important Notes
1. The client supplies `actor_label` from the signed-in session's name/email;
   `actor_id` is filled by a database default from `auth.uid()` when signed in.
2. Log entries can never be edited or deleted through the app, preserving a
   tamper-evident trail.
*/

CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_label text NOT NULL DEFAULT 'Admin',
  action text NOT NULL,
  entity text NOT NULL,
  entity_label text NOT NULL,
  details text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON audit_logs TO authenticated;

DROP POLICY IF EXISTS "admins_select_audit_logs" ON audit_logs;
CREATE POLICY "admins_select_audit_logs" ON audit_logs FOR SELECT
  TO authenticated USING (is_current_user_admin());

DROP POLICY IF EXISTS "admins_insert_audit_logs" ON audit_logs;
CREATE POLICY "admins_insert_audit_logs" ON audit_logs FOR INSERT
  TO authenticated WITH CHECK (is_current_user_admin());
