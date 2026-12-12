# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Nigeria): resident registration (indigenes), member directory, news, development projects, sector/ward information, and a home-page ward map.
- Two audiences: public residents (browse news/projects, register, view directory/map) and signed-in admins (moderation, CMS, reporting, analytics, audit, member search).
- Performance is a stated priority: site must stay lightweight for users on low-bandwidth networks and low-end mobile devices.

## Brand personality & voice

- Civic, trustworthy, community-focused; informative and formal-but-warm, fitting a government/community body.
- Bilingual presentation: English default with Nupe as local-language option.

## Visual design & UX direction

- Vite + React, Tailwind classes, lucide-react icons.
- Interactive ward map on home page: Leaflet with OpenStreetMap tiles, one pin per ward, lazy-loaded when scrolled into view; blue pins for geocoded wards, grey for approximate fallbacks; popup on tap; translated map headings.
- Admin dashboard tabs (overview, users, news, projects, reports, analytics, audit); create/edit flows use modals; projects include progress slider and progress-update feed.
- Admin Overview tab: stat cards plus three summary bar charts (members by ward, academic level, top professions) — horizontal bars, animated fill, friendly empty states; stack vertically on small screens.
- Analytics tab: deeper breakdowns plus demographic charts (Gender, Age Groups, Marital Status) reusing the shared animated bar chart component.
- Charts label skipped/blank optional-field data as "Not specified".
- Admin filter controls sit in a row alongside search boxes, combining (AND) logic; results count, "Clear Filters" reset, and empty-state message when nothing matches.
- Registration form is multi-step; Identity step captures community-identity fields (house/family name with helper note, home address) plus optional demographic fields.
- Public article page handles missing/unpublished content with friendly error states.
- Language switcher ("NU"/"EN") in top nav and mobile menu; choice persisted on device.
- Project cards display ward name when no specific location is set.

## Decisions, constraints & rationale

- Canonical ward list: exactly 11 wards — Baro, Boku, Dauaci, Ekobadeggi, Ekossa, Ekowugi, Ekowuna, Etsugaie, Kutiriko, Magaji, Tagagi. Kintako and Kintifi are districts, not wards.
- Ward rename migration: old Kintako/Kintifi ward rows renamed to Ekobadeggi/Ekowuna so two existing members kept ward links; may need manual reassignment.
- Dropdowns read wards from the database so ward changes propagate automatically; only the map component had a hardcoded list (updated).
- New member fields: House/Family Name (optional), Home Address, Gender, DOB, Marital Status — all optional; age grouping derived from DOB at query time (shared by admin filters and Analytics chart).
- Admin member search (User Verification tab): text search (name, phone, title, profession) plus dropdown filters — ward, qualification, field of study, gender, age group, marital status; AND logic; "Clear Filters" resets.
- Indigenes CSV report includes the new fields.
- Privacy: gender, marital status, DOB, home address are admin-only; public directory shows only name, profession, ward, skills. Demographic charts are admin-facing only.
- Ward map: Leaflet + react-leaflet (necessitated by feature); no public ward boundary data, so pins geocoded at load with fallback coords around Agaie town; geocoding cached; "approximate positions" disclaimer shown.
- Directory and Projects pages have public ward filters; Projects also filters by status and sector.
- Nupe translation covers public site only; admin dashboard and DB-sourced content untranslated; Nupe wording provisional.
- Draft news hidden from public; direct links show "not yet published"; visible in admin only.
- Custom audit logging table records admin actions, surfaced as live Audit Logs tab.
- Reports: real client-side CSV downloads — six types (indigenes, projects, ward distribution, skills, news, audit).
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and working sign-out.
- Imports use `@/` alias; lucide-react icons (per `.bolt/prompt`).
- **Performance plan (agreed direction, in progress):**
  - Route-level code splitting so the initial download is small (app was one large bundle); map stays lazy-loaded.
  - Reduce fonts from three families/weights to two; enable build-time compression; trim icon imports to used icons.
  - Images: responsive hero photo (small srcset for phones), lazy-load placeholders, modern format (e.g. WebP) when supported; directory member photos as lazy thumbnails in list, full photo only in detail view.
  - Map: lower tile resolution (retina off) on small screens, max zoom cap, tile caching via browser cache.
  - Data fetching: in-place record updates in admin instead of full refetch; combine/trim home-page request burst; select only displayed fields.

## Open questions & assumptions

- Pending user answers on performance: keep hero photo vs lighter background; OK to drop the third body font; how often admin dashboard is used on phones (affects optimization depth).
- Ward pin positions approximate; could switch to polygons if official GIS data is obtained; user asked to report misplaced pins — especially Ekobadeggi and Ekowuna.
- The two auto-migrated members may belong in other wards; reassignment pending confirmation.
- Nupe wording needs fluent-speaker review, including map strings.
- New member fields and summary charts not yet visually verified; gender/marital-status filter options (fixed lists vs member values) TBD.
- Not built: PDF report export, notifications feed for registrations, real-time audit notifications.
- Admin roles/permissions assumed simple; fine-grained roles unresolved.
- Whether admin member search should extend to public directory or CSV export with filters applied is unresolved.