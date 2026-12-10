# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Nigeria): resident registration (indigenes), member directory, news, development projects, and sector/ward information.
- Two audiences: public residents (browse news/projects, register, view directory) and signed-in admins (moderation, CMS, reporting, audit).

## Brand personality & voice

- Civic, trustworthy, community-focused; content is local-government oriented (wards, sectors, indigene records).
- Voice is informative and formal-but-warm, appropriate for a government/community body.
- Bilingual presentation: English default with Nupe as local-language option.

## Visual design & UX direction

- Vite + React, Tailwind classes, lucide-react icons.
- Tabbed admin dashboard layout with distinct sections per function (users, news, projects, reports, audit).
- Admin create/edit flows use modals; projects include a progress slider and progress-update feed.
- Public article page handles missing/unavailable content gracefully with friendly error/"not yet published" states.
- Language switcher button in top nav (shows "NU"/"EN") and inside the mobile menu; choice persisted on the device.
- Filtering pattern: filter controls sit alongside other filters; project cards display ward name when no specific location is set.

## Decisions, constraints & rationale

- Canonical ward list: exactly 11 wards of Agaie LGA — Ekossa, Baro, Kintako, Kintifi, Kutiriko, Etsugaie, Magaji, Boku, Tagagi, Dauaci, Ekowugi. Earlier incorrect entries (e.g. Lapai, Gbara) were removed; existing registrations kept ward where names matched. About page count corrected to 11.
- Directory and Projects pages both have public ward filters over the 11-ward list; Projects also filters by status and sector.
- Nupe language switching implemented for the entire public site (home, news, directory, projects, sectors, opportunities, registration, footer) via a translation key layer; preference remembered locally. Admin dashboard and DB-sourced dynamic content (article titles, project names, member entries) remain untranslated.
- Nupe translations are best-effort approximations; flagged for review by a fluent speaker — treat as provisional pending native validation.
- Draft (unpublished) news fully hidden from public; direct links show a "not yet published" message; drafts visible only in admin portal.
- Custom audit logging table records admin actions (user verification, news publish, project edits, etc.), surfaced as a live Audit Logs tab — for accountability.
- Reports generate real client-side CSV downloads (indigenes, projects, ward distribution, skills, news, audit) — six report types.
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and a working sign-out; public directory uses privacy-safe contact details.
- Imports use `@/` path alias; icons from lucide-react; no extra UI/icon packages (per `.bolt/prompt` global instructions).

## Open questions & assumptions

- Nupe wording needs review by a fluent speaker; user may request phrase adjustments.
- Optional extras identified but not built: PDF report export (CSV only today) and a notifications feed for new registrations.
- Admin roles/permissions assumed simple (signed-in admins); fine-grained roles unresolved.
- No real-time notifications for audit events; polling/refetch only.
- Public news/project pages assumed read-only; moderation limited to publish flag.
- Nupe translations limited to static public UI; extending them to admin or dynamic DB content unresolved.