# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Nigeria): resident registration (indigenes), member directory, news, development projects, sector/ward information, and a home-page ward map.
- Two audiences: public residents (browse news/projects, register, view directory/map) and signed-in admins (moderation, CMS, reporting, analytics, audit, member search).

## Brand personality & voice

- Civic, trustworthy, community-focused; informative and formal-but-warm, fitting a government/community body.
- Bilingual presentation: English default with Nupe as local-language option.

## Visual design & UX direction

- Vite + React, Tailwind classes, lucide-react icons.
- Interactive ward map on home page: Leaflet with OpenStreetMap tiles, one pin per ward, lazy-loaded when scrolled into view; blue pins for geocoded wards, grey for approximate fallbacks; popup on tap; translated map headings.
- Admin dashboard tabs (overview, users, news, projects, reports, analytics, audit); create/edit flows use modals; projects include progress slider and progress-update feed.
- Admin Overview tab: stat cards followed by three summary bar charts (members by ward, by academic level, top professions) — horizontal bars, animated fill, friendly empty states; charts stack vertically on smaller admin screens.
- Shared chart component used by both Overview and Analytics tabs for visual consistency; Analytics keeps deeper breakdowns (percentages, employment status).
- Admin filter controls sit in a row alongside search boxes, combining (AND) logic; results count, "Clear Filters" reset, and empty-state message when nothing matches.
- Public article page handles missing/unpublished content with friendly error states.
- Language switcher ("NU"/"EN") in top nav and mobile menu; choice persisted on device.
- Project cards display ward name when no specific location is set.

## Decisions, constraints & rationale

- Canonical ward list: exactly 11 wards — Ekossa, Baro, Kintako, Kintifi, Kutiriko, Etsugaie, Magaji, Boku, Tagagi, Dauaci, Ekowugi.
- Admin member search (User Verification tab): text search matches name, phone, title, and profession; three dropdown filters — ward, qualification/level of academics, and field of study/background — derived dynamically from registered member values.
- Admin Overview shows summary charts of members by ward, academic level, and top professions (profession chart is unique to Overview); implemented as a reusable shared chart component reused by the Analytics tab.
- Ward map: Leaflet + react-leaflet (necessitated by feature); no public ward boundary data, so pins geocoded at load with fallback coords around Agaie town; geocoding cached; "approximate positions" disclaimer shown.
- Directory and Projects pages have public ward filters; Projects also filters by status and sector.
- Nupe translation layer covers the public site; admin dashboard and DB-sourced content untranslated; Nupe wording provisional.
- Draft news hidden from public; direct links show "not yet published"; visible in admin only.
- Custom audit logging table records admin actions, surfaced as live Audit Logs tab.
- Reports generate real client-side CSV downloads — six types (indigenes, projects, ward distribution, skills, news, audit).
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and working sign-out; public directory uses privacy-safe contact details.
- Imports use `@/` alias; lucide-react icons (per `.bolt/prompt`).

## Open questions & assumptions

- Ward pin positions approximate; could switch to polygons if official GIS data is obtained; user asked to report misplaced pins.
- Nupe wording needs fluent-speaker review, including map strings.
- New summary charts not yet visually verified in a browser; layout assumes sensible stacking on small screens.
- Not built: PDF report export, notifications feed for registrations, real-time audit notifications.
- Admin roles/permissions assumed simple; fine-grained roles unresolved.
- Whether admin member search should extend to the public directory or export (CSV) with filters applied is unresolved.