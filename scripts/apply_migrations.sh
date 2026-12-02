#!/usr/bin/env bash
# Applies all content migrations to Supabase in the right order.
# Usage:  SUPABASE_DB_URL='postgresql://postgres.<ref>:<password>@<host>:5432/postgres' bash scripts/apply_migrations.sh
# Get the URL from Supabase > Project Settings > Database > Connection string (use the Session pooler).
# Every file is idempotent, so re-running is safe. Uses psql, or Docker if psql isn't installed.
set -euo pipefail
: "${SUPABASE_DB_URL:?Set SUPABASE_DB_URL first (see the comment at the top of this file)}"
cd "$(dirname "$0")/../db/migrations"

FILES=(
  add_review_to_blog_posts.sql
  create_resources.sql
  insert_homelab_posts.sql
  insert_project_posts.sql
  insert_more_posts.sql
  insert_batcave_posts.sql
  insert_work_posts.sql
  insert_new_projects.sql
  insert_batcave_projects.sql
  insert_github_projects.sql
  add_sort_order_to_projects.sql
  insert_aws_userdata_post.sql
)

if command -v psql >/dev/null 2>&1; then
  run() { psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -q -f "$1"; }
else
  run() { docker run --rm -i postgres:16-alpine psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -q < "$1"; }
fi

for f in "${FILES[@]}"; do
  echo "==> $f"
  run "$f"
done
echo "Done. Open /admin/review to approve posts, and publish projects in /admin/projects."
