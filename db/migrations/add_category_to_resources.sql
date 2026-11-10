-- Migration: categories for the Toolbox directory. Idempotent.
ALTER TABLE resources ADD COLUMN IF NOT EXISTS category TEXT;

UPDATE resources r SET category = c.category
  FROM (VALUES
    ('Herdr',                    'AI & agents'),
    ('Model Context Protocol',   'AI & agents'),
    ('Langfuse',                 'AI & agents'),
    ('n8n',                      'Automation'),
    ('OpenWA',                   'Automation'),
    ('Remotion',                 'Automation'),
    ('Terraform',                'Cloud & DevOps'),
    ('LocalStack',               'Cloud & DevOps'),
    ('Oracle Cloud Always Free', 'Cloud & DevOps'),
    ('autoheal',                 'Cloud & DevOps'),
    ('Tailscale',                'Networking & access'),
    ('Cloudflare Tunnel',        'Networking & access'),
    ('Caddy',                    'Networking & access'),
    ('RustDesk',                 'Networking & access'),
    ('ERPNext',                  'Self-hosted apps'),
    ('SearXNG',                  'Self-hosted apps'),
    ('Home Assistant',           'Smart home & IoT'),
    ('ESPHome',                  'Smart home & IoT')
  ) AS c(title, category)
 WHERE r.title = c.title AND r.category IS NULL;
