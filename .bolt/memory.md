# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Local Government Area, Nigeria): resident registration (indigenes), member directory, news, development projects, and sector/ward information.
- Two audiences: public residents (browse news/projects, register, view directory) and signed-in admins (moderation, CMS, reporting, audit).

## Brand personality & voice

- Civic, trustworthy, community-focused; content is local-government oriented (wards, sectors, indigene records).
- Voice is informative and formal-but-warm, appropriate for a government/community body.

## Visual design & UX direction

- Built with Vite + React, Tailwind CSS classes, lucide-react icons.
- Tabbed admin dashboard layout with distinct sections per function (users, news, projects, reports, audit).
- Admin forms use modal-based create/edit flows; projects include a progress slider and progress-update feed.
- Admin-only actions are gated behind auth context (user role checks) with sensitive actions recorded to audit log.

## Decisions, constraints & rationale

- Custom audit logging: a dedicated database table records admin actions (user verification, news publish, project edits, etc.), surfaced as a live Audit Logs tab — chosen over placeholder text for accountability.
- Reports generate real CSV downloads client-side (indigenes, projects, ward distribution, skills, news, audit) — six report types.
- News CMS supports create/edit/publish/unpublish/delete; Projects CMS supports create/edit/delete plus progress updates.
- Imports use `@/` path alias; icons sourced from lucide-react; no extra UI/icon packages (per `.bolt/prompt` global instructions).

## Open questions & assumptions

- Admin roles/permissions model is assumed simple (signed-in admins); fine-grained roles unresolved.
- PDF export for reports not implemented — only CSV; may need PDF later.
- Assumed no real-time notifications for audit events; polling/refetch only.
- Public-facing news/project pages assumed read-only without moderation states beyond publish flag.