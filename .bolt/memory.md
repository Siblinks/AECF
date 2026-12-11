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
- Admin Overview tab: stat cards, then three summary bar charts (members by ward, academic level, top professions) — horizontal bars, animated fill, friendly empty states; charts stack vertically on small screens.
- Analytics tab: deeper breakdowns plus demographic summary charts — Gender Distribution, Age Groups (Under 18, 18–25, 26–35, 36–45, 46–60, 60+), and Marital Status — reusing the shared animated bar chart component; stack on smaller screens.
- Charts label skipped/blank optional-field data as "Not specified".
- Admin filter controls sit in a row alongside search boxes, combining (AND) logic; results count, "Clear Filters" reset, and empty-state message when nothing matches.
- Registration form is multi-step; Identity step captures community-identity fields (house/family name with helper note, home address) plus optional demographic fields.
- Public article page handles missing/unpublished content with friendly error states.
- Language switcher ("NU"/"EN") in top nav and mobile menu; choice persisted on device.
- Project cards display ward name when no specific location is set.

## Decisions, constraints & rationale

- Canonical ward list: exactly 11 wards — Baro, Boku, Dauaci, Ekobadeggi, Ekossa, Ekowugi, Ekowuna, Etsugaie, Kutiriko, Magaji, Tagagi. Kintako and Kintifi are districts, not wards.
- Ward rename migration: the old Kintako and Kintifi ward rows were renamed to Ekobadeggi and Ekowuna respectively so the two existing members retained ward links; members may need manual reassignment if misplaced.
- Dropdowns (registration, directory, projects, admin filters) read wards from the database, so ward changes propagate automatically; only the map component had a hardcoded list (now updated).
- New member fields: House/Family Name (optional), Home Address, Gender, Date of Birth, Marital Status. All demographic fields optional.
- Age grouping derived from stored DOB at query time (not stored age bands) — reused by admin filters and Analytics Age Groups chart.
- Admin member search (User Verification tab): text search matches name, phone, title, profession; dropdown filters — ward, qualification, field of study, gender, age group, marital status; AND logic; "Clear Filters" resets.
- Indigenes CSV report includes the new fields.
- Privacy: gender, marital status, DOB, home address are admin-only; public directory shows only name, profession, ward, skills. Demographic charts are admin-facing only.
- Ward map: Leaflet + react-leaflet (necessitated by feature); no public ward boundary data, so pins geocoded at load with fallback coords around Agaie town; geocoding cached; "approximate positions" disclaimer shown. New ward names will be geocoded fresh and may land as grey approximate pins.
- Directory and Projects pages have public ward filters; Projects also filters by status and sector.
- Nupe translation covers public site; admin dashboard and DB-sourced content untranslated; Nupe wording provisional.
- Draft news hidden from public; direct links show "not yet published"; visible in admin only.
- Custom audit logging table records admin actions, surfaced as live Audit Logs tab.
- Reports: real client-side CSV downloads — six types (indigenes, projects, ward distribution, skills, news, audit).
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and working sign-out.
- Imports use `@/` alias; lucide-react icons (per `.bolt/prompt`).
- Analytics demographic charts are frontend-only (DB fields already exist).

## Open questions & assumptions

- Ward pin positions approximate; could switch to polygons if official GIS data is obtained; user asked to report misplaced pins — especially the two renamed wards (Ekobadeggi, Ekowuna).
- The two members auto-migrated from Kintako/Kintifi to Ekobadeggi/Ekowuna may belong elsewhere; reassignment pending confirmation.
- Nupe wording needs fluent-speaker review, including map strings.
- New member fields and the new summary charts not yet visually verified in browser; filter dropdown options for gender/marital status (fixed lists vs member values) TBD.
- Not built: PDF report export, notifications feed for registrations, real-time audit notifications.
- Admin roles/permissions assumed simple; fine-grained roles unresolved.
- Whether admin member search should extend to the public directory or CSV export with filters applied is unresolved.