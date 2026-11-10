-- Migration: Review workflow for blog posts (run this BEFORE the insert_*posts.sql files)
-- review: pending (new draft) -> approved (scheduled or live) | declined
-- source_date: when the underlying work really happened (kept so a post can be unscheduled)
-- A post is only visible to the public when it is published, approved, and its date has arrived.
-- Approving a post in /admin/review schedules it automatically: one slot every 2 days.

ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS review TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE blog_posts DROP CONSTRAINT IF EXISTS blog_posts_review_check;
ALTER TABLE blog_posts ADD CONSTRAINT blog_posts_review_check CHECK (review IN ('pending', 'approved', 'declined'));
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS source_date TIMESTAMPTZ;

-- Posts that are already live stay live.
UPDATE blog_posts SET review = 'approved' WHERE status = 'published' AND review = 'pending';

DROP POLICY IF EXISTS "Public read published blog_posts" ON blog_posts;
CREATE POLICY "Public read published blog_posts" ON blog_posts FOR SELECT
  USING (
    status = 'published'
    AND review = 'approved'
    AND (published_at IS NULL OR published_at <= now())
  );
