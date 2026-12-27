# General academic updates — 27 December 2026

This change is based on the existing production-source privacy patch, not the newer unrelated main-branch redesign. It does not change the homepage, forces preparation pages, shared navigation, tests, payments, or database schema.

- /learn: optional study-task dates, local reminder center, academic progress, private local data export and removal.
- /scholarships/tracker: five official provider sources with checked dates and explicit current-status snapshots; manual personal date and application progress tracking. No automated feed or claim of currently open intake.
- /ebooks: level/subject/search filters, local bookmarks shared with the study desk, incremental display, responsive local image sizing.
- /guides and /learn/[slug]: three original general academic starter guides, with existing CMS pages overriding matching starter templates. Administrator can import templates as draft content through CMS → Learning pages and then publish edits. Drafts do not change the current site.
- Academic-only theme: optional theme inside the learning workspace, library and guides. It does not change other pages.
- Feedback: existing private submission flow is retained; a website-experience topic explicitly covers bug reports; inbox can filter by page and category.
- /account/privacy: local-data download/removal, existing profile/recovery entry points, and user-initiated account-data/deletion request emails. Online account deletion is reviewed manually and not implemented as an automatic destructive action.

Local reminders are shown when the learning hub is opened; no push or email reminder service is configured. Browser data does not sync to user accounts or other devices. No user records are accessed or changed in this patch. Provider status is a dated snapshot and users should verify dates directly.

Tests:
- node scripts/test-academic-updates.cjs
- node scripts/test-cms.cjs
- npm run typecheck

Do not merge this branch directly onto a divergent production branch without checking its base and release configuration.
