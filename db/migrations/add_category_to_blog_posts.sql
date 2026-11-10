-- Migration: categories for blog posts (used by the Blog page filter pills). Idempotent.
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS category TEXT;

UPDATE blog_posts p SET category = c.category
  FROM (VALUES
    ('serverless-infrastructure-dilemma',                  'Cloud & DevOps'),
    ('cross-platform-repo-autosync',                       'Homelab & networking'),
    ('aws-meetup',                                         'Teaching & community'),
    ('devopsdays-2026',                                    'Teaching & community'),
    ('cascading-llm-provider-fallbacks',                   'AI agents & MCP'),
    ('risk-adaptive-pass-threshold',                       'AI agents & MCP'),
    ('iam-allowed-but-was-it-wise-ai-agents',              'AI agents & MCP'),
    ('supabase-mcp-across-ai-clients',                     'AI agents & MCP'),
    ('mcp-server-for-erp-tool-design',                     'AI agents & MCP'),
    ('agent-gateway-confirmation-fallback-pruned-tools',   'AI agents & MCP'),
    ('self-audit-hackathon-project-production-readiness',  'Security'),
    ('frappe-ssrf-guard-broke-webhook',                    'Security'),
    ('windows-installer-audit-isolation-toolkit',          'Security'),
    ('sshfs-hung-mounts-freezing-desktop',                 'Homelab & networking'),
    ('mqtt-laptop-power-agent-home-assistant',             'Homelab & networking'),
    ('cron-flock-supervisor-pattern',                      'Homelab & networking'),
    ('autoheal-restart-loop-unhealthy-container',          'Homelab & networking'),
    ('dhcp-lease-times-roaming-stalls',                    'Homelab & networking'),
    ('esp32-wifi-modem-sleep-dtim-watchdog',               'Homelab & networking'),
    ('esp32-room-relays-usb-serial-bridge',                'Homelab & networking'),
    ('cloudflare-r2-presigned-uploads-cors',               'Cloud & DevOps'),
    ('erp-backup-restore-r2-weekly',                       'Cloud & DevOps'),
    ('devlaunch-lite-internal-developer-platform',         'Cloud & DevOps'),
    ('tender-radar-ingestion-neon-vercel',                 'Cloud & DevOps'),
    ('ci-exit-code-137-out-of-memory',                     'Cloud & DevOps'),
    ('oracle-always-free-ampere-n8n',                      'Automation'),
    ('consent-first-whatsapp-campaigns-openwa',            'Automation'),
    ('content-pipeline-human-veto-telegram',               'Automation'),
    ('supabase-egress-polling-circuit-breaker',            'Apps & engineering'),
    ('python-desktop-app-github-actions-releases',         'Apps & engineering'),
    ('portfolio-redesign-spec-sheet',                      'Apps & engineering'),
    ('offline-first-multi-branch-pos',                     'Apps & engineering'),
    ('audit-landing-page-claims-against-system',           'Apps & engineering'),
    ('database-triggers-to-typescript-ledger-engine',      'Apps & engineering'),
    ('red-team-course-slides-claude-code-python-pptx',     'Teaching & community')
  ) AS c(slug, category)
 WHERE p.slug = c.slug AND p.category IS NULL;
