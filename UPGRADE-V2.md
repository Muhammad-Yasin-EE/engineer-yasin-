# Engineer Yasin Digital Prep Portal — v2.0.0

Base: GitHub `Muhammad-Yasin-EE/engineer-yasin-`, main archive from commit `970042ad2992da97efd714e642bfcda1d09f48e2`, retrieved 21 December 2026. Existing domain, framework, colors, public assets, pricing, routes and core portal were preserved. The v2 branch has a successful Vercel preview. Production rollout is intentionally phased.

## Fixes

- **Quiz engine:** correct recognition of verbal/non-verbal/academic IDs, deterministic question generation, normalized options, no exact duplicate exercise signatures within generated test samples, and restored database quiz question loading for UUID quizzes. Academic subject pools expanded; repeated generator material deduplicated and filled with clearly solvable practice exercises. Similar concepts can still repeat across different tests; no claim of official or wholly unique questions is made.
- **Quiz session:** real deadline, latest answers on automatic/normal submission, one focus-loss strike per excursion, repeat-submission guard, server-computed score and error feedback. Generated quizzes save with practice keys rather than invalid UUIDs. Results are practice reports, not official selection certification.
- **ISSB:** TAT evaluates the latest story, missing scenario images restored in mock exam, mock exam timer tracks current picture, IO evaluator missing variable fixed. Credit check no longer permits unlimited direct TAT submissions or null-plan bypass; concurrent credit spending uses a compare-and-swap update. Free accounts spend a credit per submitted evaluation rather than merely viewing an exercise.
- **Admin:** guard mutation endpoints, validate quiz upload and image files, use persistent Supabase rows/storage instead of Vercel filesystem, repair quiz notifications, validate cron authentication. Profile entitlement fields protected by trigger; profile read policies restricted. The public portal-content GET remains public intentionally.
- **Checkout:** retain current manual wallet/receipt flow and existing advertised numbers/prices; validate items and calculate prices on server, reject a changed total and duplicate reference, and insert order + lines atomically. Admin verification creates owned resources and updates order status atomically. No real transaction submitted or payment provider connected during this work.
- **Authentication:** safe return-to paths after sign-in, signup and Google OAuth; avoid trusting arbitrary forwarded host; signup email callback includes destination. Existing Supabase OAuth/email settings required.
- **Routes/UI:** restored broken GTO, ranks, pricing, e-resource detail, legacy navy links, selection-center shortcuts, and missing static images. Search query now returns matching database quizzes. Added not-found/retry pages, accessible focus states, less motion, responsive nav and page spacing. Existing visual identity remains: navy, red and gold, original photography/logos. Replaced simulated live counters and unverified testimonial ticker with actual resource links.
- **Build:** resolved pre-existing TypeScript errors, removed ignoreBuildErrors flag, avoided network font download by using a system font, isolated route config/data to valid modules.

## Required deployment procedure

1. Back up existing Vercel production deployment and database. Check Vercel project is linked to the exact repo and the actual current main commit is unchanged. If newer commits exist, merge these changes deliberately rather than overwrite.
2. Use a new Git branch (e.g. `v2-audit-fixes`) and a Vercel preview, not main. Source archive includes no production environment file; use the project's existing environment variable settings. Build placeholders used for local tests are NOT real config.
3. Verify the live Supabase schema, existing grants/policies and any custom portal content first. Export any existing local portal items before migrating. The migrations assume the prior profile, score, quiz, order, purchase, reviews and storage schemas. Run on a staging database first, using the SQL editor as an authorized owner:
   - `migrations/20261221_portal_security.sql`
   - `migrations/20261221_practice_scores.sql`
   - `migrations/20261221_manual_payments.sql`
   These migrations modify database authorization and introduce RPCs; applying them to production before the corresponding frontend deploy may interrupt old score and checkout writes. Do not run the original `supabase_schema.sql` (it recreates tables). Never paste service-role secrets in chat.
4. With staging credentials, use separate test user and admin roles to verify: login/signup/OAuth, quiz load/timer/save/review, TAT and AI credits under concurrent requests, score history/leaderboard, paid vs free download, portal create/delete and image upload, unauthorized requests (401/403), order receipt recording and test verification. Use mock receipts and no real payment. Check mobile (320/375/768 px) and desktop (1440 px).
5. Confirm Resend sender domain is authorized; existing sender address was preserved because the verified account is unknown. Verify email delivery, Vercel cron, and live Supabase security settings. Review current content (dates, recruitment rules and study answers) with domain expertise. Confirm all staging flows and roll back if any fail.
6. Then merge branch, monitor Vercel deployment, and verify the existing custom domain. No DNS change is needed if the current project deployment stays connected.

## Local commands

```sh
npm ci
npm run typecheck
npm run test:v2
npm run build
npm run start
```

The focused checks exercise 180 generated exams (11,880 question entries) across three course IDs, including deterministic output, exam counts/time limits, correct-option bounds, scoring and exact structural duplicates within each sample. They do not prove all answers factually correct or that all visual questions are distinct in appearance. Production integrations cannot be verified without authorized GitHub write, Vercel and Supabase staging access.


## Live-schema audit and additional hardening

A read-only audit on 21 December confirmed 547 database quizzes were marked paid, authenticated users could insert their own purchases, the receipt bucket was public, and profile fields were publicly readable. The owner confirmed enforcing existing paid quiz prices, retaining free generated exams, and no paid infrastructure upgrade. No historical purchases were deleted: five existing purchases had no matching verified order and require the owner's independent review before any entitlement removal.

The signed receipt route, paid quiz access RPC/RLS, verified-order-only quiz entitlement, server-side quiz and catalog checkout pricing, duplicate reference prevention, and per-user score history privacy were added. Administrators can configure a quiz's paid status and price; quizzes with no valid price cannot be added to checkout. Existing prices are unchanged.

An isolated free Supabase project was provisioned with the audited relevant schema and synthetic data only. The full migrations and database assertions passed for paid/free quiz access, cross-user isolation, role privileges, direct profile self-escalation, duplicate transaction reference rejection, idempotent mixed quiz/book order verification, score percentage/history and receipt privacy. Synthetic test records were rolled back. This is a schema-matched minimal staging database, not a complete copy of production, and no real money was handled.

### Production expand/contract rollout

The three original migrations are for staging or a maintenance-window combined release. For a live rollout, use `migrations/rollout/01-expand.sql` and `02-contract.sql` **instead**, in order: phase 1 establishes new columns/RPCs without interrupting the old frontend; merge and verify the new Vercel production deployment; immediately run phase 2 to close legacy write paths, protect paid question reads, and privatize receipts. Preserve existing production deployment and create a restricted same-database snapshot of affected data and policies before phase 1. On the free plan this is not an independent disaster recovery backup. Do not execute the original three scripts in addition to the phased scripts.

The production inventory also showed 503 of 547 paid quiz metadata rows had no stored questions, although all 547 had positive existing prices (PKR 10–20). Recognised pre-seeded test-title patterns now resolve to the matching deterministic practice generator, including academic tests 21–25. Generated route aliases are checked against matching paid metadata, and a paid quiz with neither stored questions nor a recognised generated title cannot be purchased. Such generated content is practice material, not verified official papers. The expanded local suite covers 195 tests and 12,630 question entries; factual subject review is still necessary.
