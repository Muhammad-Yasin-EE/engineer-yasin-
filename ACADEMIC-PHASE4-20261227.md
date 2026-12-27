# Academic and privacy maintenance — 27 December 2026

This update extends exactly the reviewed academic/privacy release commit 77d53a3. No home, Army, Navy, Air Force, ISSB, recruitment, payment, or test-specific pages or navigation are edited.

- Learning workspace: self-assessed smart revision for the bundled general English, mathematics and general science classroom questions; marks are saved only on the device.
- Offline: explicit plain-text download of three original academic guides. The service worker still does not cache private or live responses. The entire site is not an offline app.
- Browser study data: strict validation and explicit preview/confirmation to restore previously exported local JSON backups. No online data is changed by import; current local data is replaced only after confirmation.
- Academic guide draft editor: checks descriptions, image captions, duplicate links and missing internal guide destinations for three starter guide templates. No network-based broken-link verification and no automatic publication.
- Privacy: optional academic aggregate analytics disabled by default; explicit choice on the privacy page; do-not-track/global privacy control override. The pre-existing Vercel Analytics component is no longer loaded globally, reducing collection on unrelated pages; no expansion of analytics scope.
- Defensive auth: reject unsafe encoded redirect destinations; require same origin on CMS write requests.
- Existing content draft / preview / revision / five saved draft backups / private inbox remain available. These are not full database snapshots. No real user account creation, password-reset email, database backup, restore or data migration is performed.

Local regression tests: scripts/test-phase4-academic.cjs, scripts/test-academic-updates.cjs, scripts/test-auth-flow.cjs, scripts/test-cms.cjs. Production build is checked with placeholder environment (no real user records). Real email delivery and visual/device benchmarks require production testing.
