# Educational CMS V4

Admin: /admin/cms. Overview displays counts of profiles, CMS content, and anonymous daily views for /learn, /ebooks and /study-practice. The new counter does not store user IDs, full URLs, IP addresses or session cookies. It counts page views, not unique users, and starts on release. Vercel's existing site analytics remains separate.

SEO: publish directory titles/descriptions and no-index settings; custom learning pages have optional search titles/robots flags, and sitemap includes published indexable pages. Old CMS JSON without SEO settings remains valid. Legacy site sections are unchanged.

Media: upload public JPEG, PNG, WebP up to 4 MB; convert to compressed WebP, remove image metadata, limit to 1600px, and store in the existing public portal-images bucket under cms-education/. Replace references in the current draft without deleting old files. Never upload personal documents or sensitive images.

Backups: five distinct prior saved draft snapshots in the existing private CMS row, plus eight previous publications and portable validated JSON draft export/import. Restore only changes the draft. Not a full database or storage backup.

Learning PWA: /learn has a manifest, optimized icons, install helper and scoped worker. Only a generic offline notice is cached, not account data or learning page responses. Live device-specific installation must be tested.

Email: copy-ready signup and recovery HTML/subjects in admin. Supabase Auth template and SMTP settings must be configured in the Supabase dashboard; the connector does not expose those settings. No actual email delivery is changed until configuration and verification. Use a dedicated test inbox and preserve the confirmation link template variable.

Database: learning pageview table is service-only with row-level security, indexed day/section key and invoker-only counting function. Existing roles, legacy policies and authentication settings are unchanged. Security and performance advisors reported legacy warnings needing separate staged review.
