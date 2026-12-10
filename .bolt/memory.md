# Project memory

## Product intent & audience

- Community forum/civic platform for Agaie LGA (Nigeria): resident registration (indigenes), member directory, news, development projects, sector/ward information, and a home-page ward map.
- Two audiences: public residents (browse news/projects, register, view directory/map) and signed-in admins (moderation, CMS, reporting, audit).

## Brand personality & voice

- Civic, trustworthy, community-focused; informative and formal-but-warm, fitting a government/community body.
- Bilingual presentation: English default with Nupe as local-language option.

## Visual design & UX direction

- Vite + React, Tailwind classes, lucide-react icons.
- Interactive ward map on home page: Leaflet with OpenStreetMap tiles, one pin per ward, lazy-loaded only when scrolled into view; blue pins for geocoded wards, grey pins for approximate fallback placements; popup on pin tap; translated map headings (Nupe).
- Tabbed admin dashboard layout (users, news, projects, reports, audit); admin create/edit flows use modals; projects include a progress slider and progress-update feed.
- Public article page handles missing/unavailable content gracefully with friendly error/"not yet published" states.
- Language switcher ("NU"/"EN") in top nav and mobile menu; choice persisted on device.
- Filter controls sit alongside other filters; project cards display ward name when no specific location is set.

## Decisions, constraints & rationale

- Canonical ward list: exactly 11 wards of Agaie LGA — Ekossa, Baro, Kintako, Kintifi, Kutiriko, Etsugaie, Magaji, Boku, Tagagi, Dauaci, Ekowugi. Incorrect earlier entries removed; About page count corrected to 11.
- Ward map: Leaflet + react-leaflet added (necessitated by feature); ward-level boundary data isn't publicly available, so pins are geocoded at load with fallback coordinates around Agaie town; geocoding results cached to avoid repeat lookups; map section includes an "approximate positions" disclaimer note.
- Directory and Projects pages have public ward filters over the 11-ward list; Projects also filters by status and sector.
- Nupe translation key layer covers the entire public site including the new map; preference remembered locally. Admin dashboard and DB-sourced dynamic content remain untranslated; Nupe wording is provisional pending native-speaker review.
- Draft (unpublished) news hidden from public; direct links show "not yet published"; drafts visible in admin only.
- Custom audit logging table records admin actions, surfaced as a live Audit Logs tab.
- Reports generate real client-side CSV downloads — six report types (indigenes, projects, ward distribution, skills, news, audit).
- News CMS: create/edit/publish/unpublish/delete. Projects CMS: create/edit/delete plus progress updates.
- Admin auth includes role checks and working sign-out; public directory uses privacy-safe contact details.
- Imports use `@/` path alias; lucide-react icons (per `.bolt/prompt` global instructions).

## Open questions & assumptions

- Ward pin positions are approximate; if the user obtains official boundary/GIS data, map could switch to shaded polygons. User was asked to report any visibly misplaced pins.
- Nupe wording needs fluent-speaker review, including new map strings.
- Optional extras not built: PDF report export (CSV only), notifications feed for new registrations, real-time audit event notifications.
- Admin roles/permissions assumed simple; fine-grained roles unresolved.
- Nupe translations limited to static public UI; extending to admin/dynamic content unresolved.