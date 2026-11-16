import type { Database } from '../types/database.types';

type ResourceRow = Database['public']['Tables']['resources']['Row'];

export const STATIC_RESOURCES: ResourceRow[] = [
  {
    "id": "res-bynara-ai",
    "title": "Bynara AI",
    "url": "https://bynara.ai",
    "description": "Unified AI platform and API gateway providing programmatic multi-model LLM access and orchestration.",
    "kind": "tool",
    "category": "AI & agents",
    "tags": [
      "AI",
      "LLM",
      "API",
      "Orchestration"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-groqcloud",
    "title": "GroqCloud",
    "url": "https://console.groq.com",
    "description": "Ultra-fast AI inference platform powered by custom LPU hardware for instant token generation on open models.",
    "kind": "tool",
    "category": "AI & agents",
    "tags": [
      "AI",
      "Inference",
      "LPU",
      "Fast"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-articul8-ai",
    "title": "Articul8 AI",
    "url": "https://api-docs.app.articul8.ai",
    "description": "Enterprise-grade generative AI full-stack software platform and API suite for secure enterprise workflows.",
    "kind": "tool",
    "category": "AI & agents",
    "tags": [
      "AI",
      "Enterprise",
      "LLM",
      "API"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-dahl-inference",
    "title": "Dahl Inference",
    "url": "https://inference.dahl.global",
    "description": "High-speed cloud AI inference service offering OpenAI-compatible endpoints for open model weights.",
    "kind": "tool",
    "category": "AI & agents",
    "tags": [
      "AI",
      "Inference",
      "API"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-free-llm",
    "title": "Free-LLM",
    "url": "https://github.com/nejib1/Free-LLM",
    "description": "Curated repository of free LLM inference APIs, reverse proxies, and integration wrappers.",
    "kind": "repo",
    "category": "AI & agents",
    "tags": [
      "AI",
      "LLM",
      "Free",
      "Open Source"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-taste-skill",
    "title": "Taste Skill",
    "url": "https://github.com/Leonxlnx/taste-skill",
    "description": "The anti-slop frontend design skill for coding agents, enforcing curated typography, art direction, and palettes.",
    "kind": "repo",
    "category": "Agent skills",
    "tags": [
      "Skills",
      "Design",
      "Frontend",
      "Anti-Slop"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-ui-ux-pro-max",
    "title": "UI-UX-PRO MAX",
    "url": "https://github.com/ui-ux-pro-max",
    "description": "Comprehensive agent design intelligence system for crafting award-winning, production-grade interfaces.",
    "kind": "tool",
    "category": "Agent skills",
    "tags": [
      "Skills",
      "UI/UX",
      "Design",
      "Frontend"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-clone-website-skill",
    "title": "Clone-Website Skill",
    "url": "https://terminalskills.io/skills/clone-website",
    "description": "Specialized terminal skill for reverse-engineering and cleanly replicating website designs for agents.",
    "kind": "tool",
    "category": "Agent skills",
    "tags": [
      "Skills",
      "Scraping",
      "CLI",
      "Web"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-nmap",
    "title": "Nmap",
    "url": "https://nmap.org",
    "description": "The network mapper for host discovery, port scanning, OS detection, and NSE automated vulnerability checks.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Scanning",
      "Recon",
      "Network"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-burp-suite",
    "title": "Burp Suite",
    "url": "https://portswigger.net/burp",
    "description": "The premier web application penetration testing framework with proxy, Repeater, and Intruder fuzzing.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Web",
      "Pentest",
      "Proxy"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-metasploit",
    "title": "Metasploit Framework",
    "url": "https://www.metasploit.com",
    "description": "Modular penetration testing platform containing thousands of exploits, payloads, and Meterpreter post-exploitation.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Exploitation",
      "Red Team"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-wireshark",
    "title": "Wireshark",
    "url": "https://www.wireshark.org",
    "description": "Leading graphical network protocol analyzer for deep packet inspection and traffic flow analysis.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Networking",
      "PCAP",
      "Analysis"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-hashcat",
    "title": "Hashcat",
    "url": "https://hashcat.net",
    "description": "World's fastest GPU-based password recovery and hash cracking utility supporting 400+ hash modes.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Cracking",
      "Cryptography",
      "Hashes"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-john-the-ripper",
    "title": "John the Ripper",
    "url": "https://www.openwall.com/john/",
    "description": "Versatile offline password cracker supporting custom mangling rules and format extractors (ssh2john, zip2john).",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Cracking",
      "Passwords"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-hydra",
    "title": "Hydra",
    "url": "https://github.com/vanhauser-thc/thc-hydra",
    "description": "High-speed parallel network login brute-forcer supporting 50+ protocols (SSH, FTP, RDP, SMB, HTTP).",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "BruteForce",
      "Authentication"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-responder",
    "title": "Responder",
    "url": "https://github.com/lgandx/Responder",
    "description": "LLMNR, NBT-NS, and mDNS poisoner and rogue authentication server for capturing NetNTLM hashes.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Network",
      "ActiveDirectory",
      "MITM"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-bloodhound",
    "title": "BloodHound",
    "url": "https://github.com/BloodHoundAD/BloodHound",
    "description": "Graph-based visualization tool for mapping Active Directory attack paths and uncovering hidden privilege relationships.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "ActiveDirectory",
      "Graph",
      "RedTeam"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-mimikatz",
    "title": "Mimikatz",
    "url": "https://github.com/gentilkiwi/mimikatz",
    "description": "C-based Windows post-exploitation tool for dumping plaintext passwords, NTLM hashes, and Kerberos tickets from LSASS.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Windows",
      "Credentials",
      "LSASS"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-impacket",
    "title": "Impacket",
    "url": "https://github.com/fortra/impacket",
    "description": "Python library for working with network protocols, featuring psexec, wmiexec, smbexec, and secretsdump.",
    "kind": "repo",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Python",
      "ActiveDirectory",
      "LateralMovement"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-netexec",
    "title": "NetExec / CrackMapExec",
    "url": "https://github.com/Pennyw0rth/NetExec",
    "description": "The Swiss Army knife for pentesting Active Directory networks, automating credential validation and lateral movement.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "ActiveDirectory",
      "Automation",
      "LateralMovement"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-evil-winrm",
    "title": "Evil-WinRM",
    "url": "https://github.com/Hackplayers/evil-winrm",
    "description": "Ultimate Windows Remote Management shell for pentesters with Pass-the-Hash support and in-memory execution.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "WinRM",
      "Windows",
      "Shell"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-chisel",
    "title": "Chisel",
    "url": "https://github.com/jpillora/chisel",
    "description": "High-speed TCP/UDP tunnel transported over HTTP and secured via SSH for pivoting into internal subnets.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Networking",
      "Tunneling",
      "Pivoting"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-proxychains",
    "title": "Proxychains",
    "url": "https://github.com/haad/proxychains",
    "description": "Dynamic UNIX proxy wrapper forcing CLI tools to route connections through chained SOCKS/Tor proxies.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Networking",
      "Proxy",
      "Anonymity"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-sqlmap",
    "title": "SQLmap",
    "url": "https://sqlmap.org",
    "description": "Automatic SQL injection and database takeover tool for detecting and exploiting database vulnerabilities.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Web",
      "SQLi",
      "Database"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-ffuf",
    "title": "Ffuf",
    "url": "https://github.com/ffuf/ffuf",
    "description": "Blazing-fast web fuzzer written in Go for discovering endpoints, parameters, and virtual hosts.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Web",
      "Fuzzing",
      "Go"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-peass-ng",
    "title": "WinPEAS & LinPEAS",
    "url": "https://github.com/peass-ng/PEASS-ng",
    "description": "Automated privilege escalation scripts that thoroughly audit Windows and Linux configurations for local roots.",
    "kind": "repo",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "PrivEsc",
      "Windows",
      "Linux"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-gophish",
    "title": "GoPhish",
    "url": "https://getgophish.com",
    "description": "Open-source enterprise phishing framework designed for security testing and training simulations.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "SocialEngineering",
      "Phishing"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-evilginx",
    "title": "Evilginx",
    "url": "https://github.com/kgretzky/evilginx2",
    "description": "Man-in-the-middle reverse proxy phishing framework capable of bypassing 2-factor authentication.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "SocialEngineering",
      "Phishing",
      "2FA"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-setoolkit",
    "title": "Social-Engineer Toolkit (SET)",
    "url": "https://github.com/trustedsec/social-engineer-toolkit",
    "description": "Red team framework focused on human-targeted attack vectors, credential harvesting, and media generation.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "SocialEngineering",
      "Payloads"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-scapy",
    "title": "Scapy",
    "url": "https://scapy.net",
    "description": "Interactive Python packet crafting and sniffing library for forging, decoding, and analyzing network traffic.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Python",
      "Networking",
      "Packets"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-tor-browser",
    "title": "Tor Browser",
    "url": "https://www.torproject.org",
    "description": "Privacy-focused browser routing traffic through the multi-hop encrypted Tor onion network.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Privacy",
      "Tor",
      "Anonymity"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-tails-os",
    "title": "Tails OS",
    "url": "https://tails.net",
    "description": "Amnesic live Linux operating system running from RAM, routing all connections through Tor.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "OS",
      "Privacy",
      "Anonymity"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
    "id": "res-cyberchef",
    "title": "CyberChef",
    "url": "https://gchq.github.io/CyberChef",
    "description": "The Swiss Army knife of encryption, encoding, decompression, and cryptographic data transformation.",
    "kind": "tool",
    "category": "Cybersecurity",
    "tags": [
      "Security",
      "Cryptography",
      "Encoding",
      "Analysis"
    ],
    "status": "published",
    "created_at": "2026-11-15T00:00:00Z",
    "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-agent-reach",
      "title": "Agent Reach",
      "url": "https://github.com/agent-reach/agent-reach",
      "description": "Open-source AI agent skill giving LLMs zero-config web search and scraping across 13+ platforms without API keys or fees.",
      "kind": "tool",
      "category": "Agent skills",
      "tags": [
          "Skills",
          "Scraping",
          "AI",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-free-llm-api-resources",
      "title": "free-llm-api-resources",
      "url": "https://github.com/cheahjs/free-llm-api-resources",
      "description": "Curated collection of free LLM inference APIs, rate limit guides, and model catalogs covering 20+ zero-cost providers.",
      "kind": "resource",
      "category": "AI & agents",
      "tags": [
          "AI",
          "LLM",
          "Inference",
          "API",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-mysterium-network-node",
      "title": "Mysterium Network Node",
      "url": "https://github.com/mysteriumnetwork/node",
      "description": "Privacy-focused decentralized network node for secure peer-to-peer communication, zero-trust tunnels, and encrypted routing.",
      "kind": "tool",
      "category": "Networking & access",
      "tags": [
          "Privacy",
          "P2P",
          "Networking",
          "Decentralized",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-goad",
      "title": "GOAD (Game of Active Directory)",
      "url": "https://github.com/Orange-Cyberdefense/GOAD",
      "description": "Vulnerable Active Directory lab environment simulating realistic enterprise networks for hands-on red teaming and attack path analysis.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Active Directory",
          "Pentesting",
          "Lab",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-tookie-osint",
      "title": "Tookie-OSINT",
      "url": "https://github.com/Alfredredbird/tookie-osint",
      "description": "Automated open-source intelligence framework for cross-platform username reconnaissance, metadata analysis, and digital footprints.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "OSINT",
          "Recon",
          "Investigation",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-smartimage",
      "title": "SmartImage",
      "url": "https://github.com/Decimation/SmartImage",
      "description": "Intelligent automated image analysis and metadata extraction tool supporting batch reverse searching, EXIF parsing, and forensics.",
      "kind": "tool",
      "category": "AI & agents",
      "tags": [
          "Image",
          "Metadata",
          "Automation",
          "OSINT",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-bbot",
      "title": "BBOT",
      "url": "https://github.com/blacklanternsecurity/bbot",
      "description": "Modular, recursive OSINT and attack surface mapping framework built for ethical hackers and bug bounty automation.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "OSINT",
          "Recon",
          "Bug Bounty",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-dspy",
      "title": "DSPy",
      "url": "https://github.com/stanfordnlp/dspy",
      "description": "Stanford NLP framework for programmatically composing, compiling, and auto-optimizing declarative language model pipelines.",
      "kind": "tool",
      "category": "AI & agents",
      "tags": [
          "AI",
          "LLM",
          "Prompting",
          "Framework",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-skylos",
      "title": "Skylos",
      "url": "https://github.com/duriantaco/skylos",
      "description": "Deterministic local-first checkpoint and PR scanner for AI coding agents, detecting dead code, secret leaks, and security regressions.",
      "kind": "tool",
      "category": "AI & agents",
      "tags": [
          "AI",
          "Static Analysis",
          "Code Review",
          "Security",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-apify",
      "title": "Apify",
      "url": "https://apify.com",
      "description": "Comprehensive web scraping and browser automation cloud ecosystem featuring thousands of prebuilt Actors and MCP agent integrations.",
      "kind": "tool",
      "category": "Automation",
      "tags": [
          "Scraping",
          "Automation",
          "Actors",
          "Data",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-oilmotion",
      "title": "OilMotion",
      "url": "https://github.com/oilmotion/oilmotion",
      "description": "Modern open-source motion design and UI animation toolkit for designing interactive vector graphics, transitions, and prototypes.",
      "kind": "tool",
      "category": "Agent skills",
      "tags": [
          "UI/UX",
          "Animation",
          "Motion",
          "Design",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-leakix",
      "title": "LeakIX",
      "url": "https://leakix.net",
      "description": "Public search engine and threat intelligence platform indexing exposed databases, misconfigured cloud assets, and Internet vulnerabilities.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "OSINT",
          "Recon",
          "Threat Intel",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-argus",
      "title": "Argus",
      "url": "https://github.com/jasonxtn/argus",
      "description": "Real-time GitHub repository monitoring tool that flags commit changes, dependency updates, and vulnerabilities in open-source projects.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "GitHub",
          "Monitoring",
          "Automation",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-gitgraber",
      "title": "GitGraber",
      "url": "https://github.com/hisxo/gitgraber",
      "description": "Continuous GitHub monitoring utility scanning public commits in real-time to find accidentally leaked API tokens and secrets.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Secrets",
          "GitHub",
          "Recon",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-strix",
      "title": "Strix",
      "url": "https://github.com/usestrix/strix",
      "description": "Autonomous AI-powered penetration testing agent that dynamically tests target applications, uncovers vulnerabilities, and writes PoCs.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Pentesting",
          "AI",
          "Red Team",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-omniroute",
      "title": "OmniRoute",
      "url": "https://github.com/diegosouzapw/OmniRoute",
      "description": "Local-first open-source AI gateway aggregating 236+ LLM providers, 90+ free tiers, and ~1.6B free monthly tokens via MCP and REST.",
      "kind": "tool",
      "category": "AI & agents",
      "tags": [
          "AI",
          "LLM",
          "Gateway",
          "Inference",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-15T00:00:00Z",
      "updated_at": "2026-11-15T00:00:00Z"
  },
  {
      "id": "res-cloudflare-security-audit",
      "title": "Cloudflare Security Audit",
      "url": "https://github.com/cloudflare/security-audit-skill",
      "description": "Multi-phase agent skill and adversarial vulnerability discovery harness for deep automated codebase security auditing.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Agent Skills",
          "Audit",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-trivy",
      "title": "Trivy",
      "url": "https://github.com/aquasecurity/trivy",
      "description": "Comprehensive security scanner for containers, Kubernetes, code repositories, cloud infrastructure, and SBOM packages.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Containers",
          "Kubernetes",
          "Vulnerabilities",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-nuclei",
      "title": "Nuclei",
      "url": "https://github.com/projectdiscovery/nuclei",
      "description": "Fast and customizable vulnerability scanner based on community YAML DSL templates covering web, network, and cloud vectors.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Vulnerability Scanner",
          "Automation",
          "Recon",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-trufflehog",
      "title": "TruffleHog",
      "url": "https://github.com/trufflesecurity/trufflehog",
      "description": "High-performance secret scanner detecting leaked credentials, private keys, and API tokens across git histories and filesystems.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Secrets",
          "Git",
          "Audit",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-nvidia-skillspector",
      "title": "NVIDIA SkillSpector",
      "url": "https://github.com/NVIDIA/SkillSpector",
      "description": "Specialized security scanner for AI agent skills and MCP configurations, flagging prompt injection, exfiltration, and supply-chain risks.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "AI",
          "Agent Skills",
          "MCP",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-semgrep",
      "title": "Semgrep",
      "url": "https://github.com/semgrep/semgrep",
      "description": "Fast, lightweight open-source static analysis engine for detecting bugs, enforcing security invariants, and writing custom SAST rules.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Static Analysis",
          "Code Review",
          "SAST",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-openai-codex-security",
      "title": "OpenAI Codex Security",
      "url": "https://github.com/openai/codex-security",
      "description": "Threat modeling, local sandbox validation, and automated patch generation engine designed to audit code repositories.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "AI",
          "Code Review",
          "Threat Modeling",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-clamav",
      "title": "ClamAV",
      "url": "https://github.com/Cisco-Talos/clamav",
      "description": "Open-source antivirus engine for detecting trojans, viruses, malware, and malicious payloads across servers and mail systems.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "Antivirus",
          "Malware",
          "Open Source",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-claude-code-security-review",
      "title": "Claude Code Security Review",
      "url": "https://github.com/anthropics/claude-code",
      "description": "Semantic code security review and automated PR vulnerability gating engine integrated into Anthropic's agentic CLI.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "AI",
          "Code Review",
          "Claude",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-bla-blind-llm-agents",
      "title": "BLA (Blind LLM Agents)",
      "url": "https://github.com/qybaihe/bla",
      "description": "Blue defense shield and MCP server shielding binaries, web bundles, and model weights against automated reverse-engineering agents.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "AI",
          "MCP",
          "Defense",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  },
  {
      "id": "res-microsoft-pyrit",
      "title": "Microsoft PyRIT",
      "url": "https://github.com/Azure/PyRIT",
      "description": "Python Risk Identification Tool for GenAI, Microsoft's framework for automated red teaming and risk evaluation of language models.",
      "kind": "tool",
      "category": "Cybersecurity",
      "tags": [
          "Security",
          "AI",
          "Red Team",
          "Risk Assessment",
          "Want to try"
      ],
      "status": "published",
      "created_at": "2026-11-16T00:00:00Z",
      "updated_at": "2026-11-16T00:00:00Z"
  }
];
