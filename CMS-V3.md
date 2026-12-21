# Engineer Yasin CMS V3

Open `/admin/cms` after signing in with an existing administrator account. The original admin remains available at `/admin`.

- Website design: name, logo, tagline, accent, footer description, education navigation labels and an optional announcement.
- Homepage: optional educational introduction and ordered content blocks. The existing homepage and older hardcoded modules are not replaced.
- Page builder: create standalone learning pages at `/learn/<slug>`, edit title/description and add heading, text, image and button blocks. Drag blocks or use Up/Down; preview inside different width frames. No raw HTML/JavaScript embedding.
- E-books and academic study practice: add/edit/remove resources and questions, options, correct answers and explanations. Existing defaults load automatically.
- Custom scholarship/job cards: edit existing admin-added listings from the original content tool. Existing hardcoded card datasets and specialized routes are not fully editable in this release.
- Upload: public image bucket (JPEG/PNG/WebP up to 4 MB); only use public website images.
- Save draft leaves the public version untouched. Publish changes activates the whole draft. Revisions retain the previous eight published snapshots; restore copies a snapshot to the draft and requires publication to roll back.
- Settings are read from a private Supabase table. The public endpoint exposes only the published object. The admin endpoints check a verified user and the existing profile-admin role, validate input and reject stale versions. Table grants deny direct access to anon/authenticated roles and allow service-role writes. No changes to existing auth functions or account roles.
- Supabase migration `20261221204821_create_private_education_cms_documents.sql` applied to staging and production; staging synthetic versioned write tests were rolled back. RLS with no public policies is intentional.
- Run `node scripts/test-cms.cjs`, `npm run test:education`, `npm run typecheck`, and `npm run build`. For complete authenticated browser testing, an authorized admin should sign in, save a harmless draft, preview, publish, verify public page, and restore if desired. Do not test with real private images or personal user records.
