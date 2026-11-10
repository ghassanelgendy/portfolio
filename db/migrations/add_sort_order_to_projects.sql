-- Migration: Display order for projects
-- Lower sort_order shows first on /projects; projects without one come after, newest first.
-- Ranked by relevance to cloud / automation / IT roles, then by scale and recency.
-- Numbers go up in steps of 10 so you can slot a new project in between (e.g. 15).
-- Re-runnable. Slugs that don't exist yet (not inserted or not published) are simply ignored.

ALTER TABLE projects ADD COLUMN IF NOT EXISTS sort_order INTEGER;
CREATE INDEX IF NOT EXISTS projects_sort_order_idx ON projects (sort_order NULLS LAST);

UPDATE projects p
   SET sort_order = r.n
  FROM (VALUES
    ('sandbox-siege', 10),
    ('erp-mcp-agent-gateway', 20),
    ('lifeos', 30),
    ('n8n-oracle-cloud-always-free', 40),
    ('devlaunch-internal-developer-platform', 50),
    ('servixa-it-platform', 60),
    ('content-automation-human-approval', 70),
    ('batcave-homelab', 80),
    ('lead-capture-ga4-whatsapp-campaigns', 90),
    ('windows-app-isolation', 100),
    ('network-tracker-captive-portal', 110),
    ('home-automation-esp32-mqtt-voice', 120),
    ('swift-entry-attendance-aws', 130),
    ('supermarket-pos-erpnext', 140),
    ('restaurant-ordering-multi-branch-pos', 150),
    ('chronos-minimal', 160),
    ('egyptian-id-ocr', 170),
    ('tender-radar', 180),
    ('mouse-sebha', 190),
    ('sakina', 200),
    ('aws-academy-labs-terraform', 210),
    ('quik-do', 220),
    ('chronosscreentime', 230),
    ('al-bahith', 240),
    ('slidestitch', 250),
    ('pharmos', 260),
    ('bibliosync', 270),
    ('dietplanner', 280),
    ('go-moku', 290),
    ('cpuscheduler', 300),
    ('clisimulation', 310),
    ('wedding-memories-site', 320),
    ('volemachine', 330),
    ('zeptoshop', 340),
    ('gameshelf', 350),
    ('cgpacalculator', 360),
    ('signupform', 370),
    ('etchasketch', 380)
  ) AS r(slug, n)
 WHERE p.slug = r.slug;
