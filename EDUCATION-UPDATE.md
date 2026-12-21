# Education directory maintenance — 22 December 2026

Base: `main` at `1e694d3` (Engineer Yasin v2.0.0 production release). This update retains the existing site shell, domain, branding, authentication, database and checkout configuration.

## Implemented

- `/ebooks`: replaced the placeholder with eight academic books, notes and guides from original publishers, case-insensitive search, subject filters and clear empty results. No copyrighted PDFs are hosted or uploaded.
- `/scholarships`: removed image-filename overlays and misleading marketing copy. Added canonical metadata and a permanent redirect from `/scholarship` while preserving its category subroutes. Duplicate plural category URLs redirect to the already-linked singular category pages.
- Intermediate scholarship directory: provided three informational entries with primary-source links (PEEF, BISP Taleemi Wazaif, Pakistan Bait-ul-Mal Education Assistance). Do not treat them as confirmed open applications; check providers for current eligibility and deadlines.
- International and national directories: corrected admin-added field mappings, added visible error/empty-search states and clarified that application details must be checked with official providers.
- `/jobs` and `/bpsc`: clarified the difference between official announcements and on-site practice resources; BPSC now links to its official announcements and syllabi. No live job feed or new test bank is claimed.
- Fixed duplicate metadata titles and added the scholarship category routes to the sitemap.

## Validation and next steps

```sh
npm ci
npm run typecheck
npm run test:education
npm run build
```

Local builds require the existing environment variable names; use only non-production values for local tests. Do not commit credentials. Use Vercel preview and real staging integrations to verify database-backed content before production deployment. No SQL migration is required for this change.

Outstanding: check all original scholarship dates and funding figures against providers for their next cycles; confirm admin-created content with authorized staging data; add locally authored or licensed PDFs only if rights are established; check the deployed site on physical mobile devices. Production database, authentication and payment functionality were not modified or verified in this update.
