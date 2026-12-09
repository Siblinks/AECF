# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Nigeria): resident registration (indigenes), member directory, news, development projects, and sector/ward information.
- Two audiences: public residents (browse news/projects, register, view directory) and signed-in admins (moderation, CMS, reporting, audit).

## Brand personality & voice

- Civic, trustworthy, community-focused; content is local-government oriented (wards, sectors, indigene records).
- Voice is informative and formal-but-warm, appropriate for a government/community body.

## Visual design & UX direction

- Vite + React, Tailwind classes, lucide-react icons.
- Tabbed admin dashboard layout with distinct sections per function (users, news, projects, reports, audit).
- Admin create/edit flows use modals; projects include a progress slider and progress-update feed.
- Public article page handles missing/unavailable content gracefully with friendly error/"not yet published" states rather than broken pages.

## Decisions, constraints & rationale

- Draft (unpublished) news must be fully hidden from public view — direct links to drafts now show a "not yet published" message; drafts are only visible in the admin portal. Error loading also shows a clear message.
- Custom audit logging table records admin actions (user verification, news publish, project edits, etc.), surfaced as a live Audit Logs tab — chosen for accountability.
- Reports generate real client-side CSV downloads (indigenes, projects, ward distribution, skills, news, audit) — six report types.
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and a working sign-out; public directory uses privacy-safe contact details.
- Imports use `@/` path alias; icons from lucide-react; no extra UI/icon packages (per `.bolt/prompt` global instructions).

## Open questions & assumptions

- Optional extras identified but not built: PDF report export (CSV only today) and a notifications feed for new registrations.
- Admin roles/permissions assumed simple (signed-in admins); fine-grained roles unresolved.
- No real-time notifications for audit events; polling/refetch only.
- Public news/project pages assumed read-only; moderation limited to publish flag.