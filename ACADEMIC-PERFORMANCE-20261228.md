# Academic image and rendering performance — 28 December 2026

Scope: /ebooks and the learning workspace on /learn only. The existing six general academic illustrations are preserved. No forces/recruitment cards, images, pages, course data, shared auth, payment, or database settings changed.

- Prebuilt versioned WebP card image copies at 320, 480 and 768 px (18 total); the browser chooses its own appropriate responsive size. These do not require runtime image transformations. Existing user-configured image URLs retain lazy loading; original academic images are unchanged. Fixed dimensions and image aspect ratio retain the card layout.
- Only the versioned academic card asset directory has a one-year immutable cache header; use a new directory version if changing these generated files.
- Book search precomputes normalized text and saved-ID sets; filters reuse those arrays until the input changes.
- Exact file sizes for six images: originals 351,802 bytes; 320px 65,380 bytes; 480px 126,606 bytes; 768px 242,780 bytes. These are comparisons to source files, not measured reductions versus previous Next.js-optimized network responses, page weight, or PageSpeed score.
- Automated asset metadata/size tests, TypeScript, academic/CMS regression and placeholder-environment Next build. Real user performance needs a live measurement. No new external image requests, libraries, or image-generation services are introduced.
