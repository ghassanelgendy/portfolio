-- Migration: Add additional 11 'Want to try' tools to resources table
INSERT INTO resources (title, url, description, kind, category, tags, status, created_at, updated_at)
VALUES
  ('Cloudflare Security Audit', 'https://github.com/cloudflare/security-audit-skill', 'Multi-phase agent skill and adversarial vulnerability discovery harness for deep automated codebase security auditing.', 'tool', 'Cybersecurity', ARRAY['Security', 'Agent Skills', 'Audit', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('Trivy', 'https://github.com/aquasecurity/trivy', 'Comprehensive security scanner for containers, Kubernetes, code repositories, cloud infrastructure, and SBOM packages.', 'tool', 'Cybersecurity', ARRAY['Security', 'Containers', 'Kubernetes', 'Vulnerabilities', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('Nuclei', 'https://github.com/projectdiscovery/nuclei', 'Fast and customizable vulnerability scanner based on community YAML DSL templates covering web, network, and cloud vectors.', 'tool', 'Cybersecurity', ARRAY['Security', 'Vulnerability Scanner', 'Automation', 'Recon', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('TruffleHog', 'https://github.com/trufflesecurity/trufflehog', 'High-performance secret scanner detecting leaked credentials, private keys, and API tokens across git histories and filesystems.', 'tool', 'Cybersecurity', ARRAY['Security', 'Secrets', 'Git', 'Audit', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('NVIDIA SkillSpector', 'https://github.com/NVIDIA/SkillSpector', 'Specialized security scanner for AI agent skills and MCP configurations, flagging prompt injection, exfiltration, and supply-chain risks.', 'tool', 'Cybersecurity', ARRAY['Security', 'AI', 'Agent Skills', 'MCP', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('Semgrep', 'https://github.com/semgrep/semgrep', 'Fast, lightweight open-source static analysis engine for detecting bugs, enforcing security invariants, and writing custom SAST rules.', 'tool', 'Cybersecurity', ARRAY['Security', 'Static Analysis', 'Code Review', 'SAST', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('OpenAI Codex Security', 'https://github.com/openai/codex-security', 'Threat modeling, local sandbox validation, and automated patch generation engine designed to audit code repositories.', 'tool', 'Cybersecurity', ARRAY['Security', 'AI', 'Code Review', 'Threat Modeling', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('ClamAV', 'https://github.com/Cisco-Talos/clamav', 'Open-source antivirus engine for detecting trojans, viruses, malware, and malicious payloads across servers and mail systems.', 'tool', 'Cybersecurity', ARRAY['Security', 'Antivirus', 'Malware', 'Open Source', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('Claude Code Security Review', 'https://github.com/anthropics/claude-code', 'Semantic code security review and automated PR vulnerability gating engine integrated into Anthropic''s agentic CLI.', 'tool', 'Cybersecurity', ARRAY['Security', 'AI', 'Code Review', 'Claude', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('BLA (Blind LLM Agents)', 'https://github.com/qybaihe/bla', 'Blue defense shield and MCP server shielding binaries, web bundles, and model weights against automated reverse-engineering agents.', 'tool', 'Cybersecurity', ARRAY['Security', 'AI', 'MCP', 'Defense', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z'),
  ('Microsoft PyRIT', 'https://github.com/Azure/PyRIT', 'Python Risk Identification Tool for GenAI, Microsoft''s framework for automated red teaming and risk evaluation of language models.', 'tool', 'Cybersecurity', ARRAY['Security', 'AI', 'Red Team', 'Risk Assessment', 'Want to try'], 'published', '2026-11-16T00:00:00Z', '2026-11-16T00:00:00Z')
ON CONFLICT (url) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  kind = EXCLUDED.kind,
  category = EXCLUDED.category,
  tags = EXCLUDED.tags,
  status = 'published',
  updated_at = NOW();
