-- Hide the HCIA - Security certificate.
update certs set status = 'draft' where name = 'HCIA - Security';

-- Agent skills and MCP servers I use or have set up.
update resources set category = 'MCP servers' where title = 'Model Context Protocol';

insert into resources (title, url, description, kind, category, tags, status) values
 ('Supabase agent skills', 'https://github.com/supabase/agent-skills', 'Skills for working with Supabase and Postgres. Installed in my Servixa project.', 'repo', 'Agent skills', array['Skills','Supabase','PostgreSQL'], 'published'),
 ('Marketing skills', 'https://github.com/coreyhaines31/marketingskills', 'Marketing skills for coding agents: copywriting, SEO, analytics. I used them to plan the awareness campaign for the AWS Student Builder Group.', 'repo', 'Agent skills', array['Skills','Marketing','Content'], 'published'),
 ('Taste skill', 'https://github.com/Leonxlnx/taste-skill', 'A frontend design skill that pushes against generic-looking pages. I used it when I redesigned this site.', 'repo', 'Agent skills', array['Skills','Design','Frontend'], 'published'),
 ('Skills CLI', 'https://github.com/vercel-labs/skills', 'The open tool (npx skills) for finding and installing agent skills. I have its find-skills skill installed.', 'repo', 'Agent skills', array['Skills','CLI'], 'published'),
 ('Supabase MCP', 'https://supabase.com/docs/guides/getting-started/mcp', 'Lets an agent work with my Supabase projects. Set up in Claude Code, VS Code and Gemini CLI.', 'tool', 'MCP servers', array['MCP','Supabase'], 'published'),
 ('Google Analytics MCP', 'https://github.com/googleanalytics/google-analytics-mcp', 'Reads GA4 reports. It only reads data, so it can''t install the tag for you.', 'repo', 'MCP servers', array['MCP','Analytics','GA4'], 'published'),
 ('Google Stitch', 'https://stitch.withgoogle.com', 'Google''s design tool, which has an MCP server. Configured in my Gemini CLI.', 'tool', 'MCP servers', array['MCP','Design'], 'published'),
 ('Eraser', 'https://www.eraser.io', 'Diagrams from text. I have its MCP server set up in Claude Code.', 'tool', 'MCP servers', array['MCP','Diagrams'], 'published'),
 ('ERPNext MCP server', 'https://github.com/rakeshgangwar/erpnext-mcp-server', 'An open-source MCP server for ERPNext. I keep a copy in my ERP repo.', 'repo', 'MCP servers', array['MCP','ERPNext'], 'published'),
 ('Instagram MCP', 'https://github.com/mcpware/instagram-mcp', 'Instagram tools for an agent. I looked at it for the AWS group''s content pipeline.', 'repo', 'MCP servers', array['MCP','Instagram','Automation'], 'published'),
 ('Short Video Maker', 'https://github.com/gyoridavid/short-video-maker', 'Makes short videos from a script through an API and MCP server. I looked at it for the reels.', 'repo', 'MCP servers', array['MCP','Video','Automation'], 'published')
on conflict (url) do nothing;
