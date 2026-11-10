-- Architecture diagram as the screenshot for projects without a web UI.
update projects set images = '[{"url":"/projects/erp-mcp-agent-gateway-diagram.png","alt":"How the ERP, MCP server and agent gateway fit together"}]'::jsonb where slug = 'erp-mcp-agent-gateway';
update projects set images = '[{"url":"/projects/n8n-oracle-cloud-always-free-diagram.png","alt":"How n8n runs on Oracle Cloud Always Free"}]'::jsonb where slug = 'n8n-oracle-cloud-always-free';
update projects set images = '[{"url":"/projects/devlaunch-internal-developer-platform-diagram.png","alt":"The DevLaunch pipeline from YAML to EKS"}]'::jsonb where slug = 'devlaunch-internal-developer-platform';
update projects set images = '[{"url":"/projects/mouse-sebha-diagram.png","alt":"How Mouse Sebha counts, displays and updates itself"}]'::jsonb where slug = 'mouse-sebha';
update projects set images = '[{"url":"/projects/chronos-minimal-diagram.png","alt":"How Chronos Minimal tracks and syncs usage"}]'::jsonb where slug = 'chronos-minimal';
update projects set images = '[{"url":"/projects/network-tracker-captive-portal-diagram.png","alt":"NetTrack on the gateway server"}]'::jsonb where slug = 'network-tracker-captive-portal';
update projects set images = '[{"url":"/projects/windows-app-isolation-diagram.png","alt":"The toolkit''s audit flow"}]'::jsonb where slug = 'windows-app-isolation';
update projects set images = '[{"url":"/projects/batcave-homelab-diagram.png","alt":"The Batcave homelab"}]'::jsonb where slug = 'batcave-homelab';
