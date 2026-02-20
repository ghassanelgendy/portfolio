-- Migration: Add sort_order column to badges and certs tables
-- Date: 2026-02-20
-- Description: Adds sort_order column to allow custom ordering of badges and certifications

-- Add sort_order column to badges table
ALTER TABLE badges ADD COLUMN IF NOT EXISTS sort_order INTEGER;

-- Add sort_order column to certs table
ALTER TABLE certs ADD COLUMN IF NOT EXISTS sort_order INTEGER;

-- Add index for better query performance when sorting
CREATE INDEX IF NOT EXISTS badges_sort_order_idx ON badges (sort_order NULLS LAST);
CREATE INDEX IF NOT EXISTS certs_sort_order_idx ON certs (sort_order NULLS LAST);
