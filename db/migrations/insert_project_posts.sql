-- Migration: Blog drafts derived from git history
-- Description: Each post is based on specific commits. published_at is the real commit date.
--              Status is 'draft'. Add your own detail where marked TODO.

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'From database triggers to a TypeScript ledger engine', 'database-triggers-to-typescript-ledger-engine',
 'Why I moved double-entry posting out of SQL triggers and into application code.',
$md$
## Context
For Servixa's finance back office I needed proper double-entry accounting: every payment, expense and invoice has to produce balanced journal entries.

## First attempt: auto-journal triggers
My first version used database triggers that created journal entries whenever a payment, expense or invoice changed. It was quick to build and worked for the simple cases.

## Why I moved it
Over two days the rules grew: manual journal entries linked to quotations and invoices, purchase bills, supplier payments, project accounting. Business logic buried in triggers is hard to test, hard to read in a diff and hard to debug when a trial balance doesn't balance.

## The fix
I migrated posting to a `LedgerPosting` engine in TypeScript. Triggers stay out of it; the engine builds the balanced entries in one place, where I can unit-test them. The reports (general ledger, trial balance, income statement, balance sheet, VAT) read from the same journal.

## Lesson
Database triggers suit invariants (a row must exist, a total must match). Rules that change with the business belong in tested application code.

TODO: add one example of an entry that exposed the problem.
$md$,
 ARRAY['PostgreSQL','TypeScript','Accounting','Architecture'], 'draft', '2026-06-26T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'database-triggers-to-typescript-ledger-engine');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Shipping a Python desktop app to Windows and Linux with GitHub Actions', 'python-desktop-app-github-actions-releases',
 'PyInstaller, auto-updates and the bugs that only show up after you ship.',
$md$
## The setup
Mouse Sebha is a Python background app for Windows, Linux and macOS. Releases are built and published by GitHub Actions: a Windows workflow, a dedicated Linux workflow, an auto-bumped version number and a changelog generated from commits since the last tag. It reached v1.0.26 in about two months.

## Bugs that only appear after shipping
- **Updater relaunch failed.** The updater started the new version from inside a PyInstaller process and inherited its environment variables, so the relaunched app broke. Fix: wipe the PyInstaller variables in the updater script before relaunch.
- **Update check crashed on a release with no assets.** Fix: handle missing release assets gracefully and skip the update.
- **Wrong notification opened the dialog (Linux).** Clicking any desktop notification triggered the app's modal. Fix: filter the D-Bus `ActionInvoked` signal by the notification's own ID.
- **CI version number read incorrectly on Linux.** Fix: read `VER_NUM` from an environment variable in the Linux workflow.

## Lesson
Test the update path on a clean machine, not on your dev box. Most of my bugs lived in the parts that run after the first install.
$md$,
 ARRAY['Python','GitHub Actions','PyInstaller','Linux','CI/CD'], 'draft', '2026-08-30T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'python-desktop-app-github-actions-releases');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Direct-to-R2 video uploads: presigned URLs and the CORS fix', 'cloudflare-r2-presigned-uploads-cors',
 'Letting guests upload large videos without routing them through a serverless function.',
$md$
## The problem
A guest upload form had to accept photos and videos. Serverless functions have request-size limits, so sending video through the function was not an option.

## The design
The function only signs a presigned R2 URL. The browser uploads straight to Cloudflare R2, then saves the metadata. Gallery images and videos are served through presigned URLs too, so the bucket can stay private, with a public/private toggle in the admin.

## What broke
- **Video uploads failed in the browser.** R2 had no CORS rules for the site's origin. Fix: enable CORS on the bucket.
- **Misleading errors.** Failures were reported generically, so guests couldn't tell what went wrong. Fix: resilient metadata parsing and accurate error messages.
- **Orphaned files.** Deleting a gallery item left the object in R2. Fix: a robust DELETE handler that removes the media too.
- **Netlify build failed on secret scanning.** Fix: sanitize the repo and configure `SECRETS_SCAN_ENABLED`.

## Lesson
Send large files around your functions, not through them, and test CORS from a real browser, because curl will not show you the problem.
$md$,
 ARRAY['Cloudflare R2','Serverless','Netlify','Vercel','CORS'], 'draft', '2026-09-19T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'cloudflare-r2-presigned-uploads-cors');

INSERT INTO blog_posts (title, slug, summary, content_md, tags, status, published_at)
SELECT 'Keeping an LLM chat widget on-topic with strict scope rules', 'llm-chat-widget-scope-rules-lead-qualification',
 'A Groq-powered assistant that qualifies leads and nothing else.',
$md$
## The goal
A company website needs a chat assistant that qualifies leads: what the visitor needs, how big their site is, how to contact them. It must not become a free general-purpose chatbot on the company's bill.

## The approach
I added the Groq-powered widget to the Servixa site with rules that restrict it to lead qualification only: it collects the details and hands them to the team, and politely declines anything else.

## Why it connects to my other work
This is the same question Sandbox Siege asks of DevOps agents: permission is not the same as good judgment. A narrow job description, explicit limits and tests for off-topic and injection attempts make an assistant safer than a clever prompt alone.

TODO: add the three most common off-topic prompts you saw and how the widget answers them.
$md$,
 ARRAY['LLM','Groq','Prompt Design','AI Agents','Security'], 'draft', '2026-09-06T12:00:00+03:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'llm-chat-widget-scope-rules-lead-qualification');
