/*
# Add house name, gender, date of birth, and marital status to indigenes

## Overview
In Agaie's local communities people commonly identify themselves by family
name or house name, so the registration form needs a place for that. This
migration also adds gender, date of birth, and marital status so the admin
dashboard can filter members by gender, age group, and marital status.

## Modified Tables

**indigenes** — new nullable columns (no existing data is touched):
- `house_name` (text) — family or house name, e.g. the household compound name
- `home_address` (text) — home address / street within the ward
- `gender` (text) — 'Male', 'Female', or 'Prefer not to say'
- `date_of_birth` (date) — used to derive age and age group in the dashboard
- `marital_status` (text) — 'Single', 'Married', 'Divorced', or 'Widowed'

## Security Changes (RLS)
- No policy changes. The `anon` and `authenticated` roles already hold
  table-level INSERT/SELECT/UPDATE grants on `indigenes`, which cover new
  columns automatically. Existing row-level policies remain in force:
  only admins can read all rows; others read only their own.

## Important Notes
1. All new columns are optional (nullable) so the public registration form
   does not have to require them.
2. Age is not stored; the app derives it from `date_of_birth` so it never
   goes stale.
3. Gender and marital status are never exposed through the public
   `public_indigenes` view; they are admin-dashboard-only fields.
*/

ALTER TABLE indigenes
  ADD COLUMN IF NOT EXISTS house_name text,
  ADD COLUMN IF NOT EXISTS home_address text,
  ADD COLUMN IF NOT EXISTS gender text,
  ADD COLUMN IF NOT EXISTS date_of_birth date,
  ADD COLUMN IF NOT EXISTS marital_status text;
