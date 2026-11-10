import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PowerFeed from "../components/ui/PowerFeed";
import Section from "../components/ui/Section";
import { useDocumentMeta, SEO_CONFIG } from "../hooks/useDocumentMeta";
import { fetchSettings, type Settings } from "../services/settings";
import { getSupabase } from "../lib/supabase";

const STACK = [
  { area: "Cloud & DevOps", items: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD (GitHub Actions, Jenkins)", "Oracle Cloud"] },
  { area: "Automation & AI agents", items: ["Python", "TypeScript / JavaScript", "n8n", "MCP servers", "REST APIs, JSON & webhooks", "Agentic AI", "LLM tooling"] },
  { area: "IT & support", items: ["Windows & Linux", "Troubleshooting", "Networking (DHCP, VPN, tunnels)", "Self-hosted ERP", "Backups & recovery", "Technical documentation"] },
  { area: "Security", items: ["Network security", "OWASP", "OSINT", "Security labs", "Windows hardening"] },
  { area: "Frontend", items: ["React", "TypeScript", "Tailwind", "UI/UX"] },
];

const HOMELAB = [
  { area: "Hardware", note: "An Intel i5-4590 server with 15 GB RAM and four disks (an LVM boot SSD, a second SSD, and a 466 GB disk split into three data volumes), running Ubuntu 26.04 LTS." },
  { area: "Workloads", note: "About 70 containers across nine Docker Compose projects: ERPNext stacks (MariaDB, Redis, queue workers, scheduler), a pgvector database, 29 images and 39 volumes." },
  { area: "AI & agents", note: "An MCP server with about 45 ERP tools, an agent gateway with confirmation before writes and model fallbacks, Langfuse tracing, a local Ollama server and a WhatsApp bot." },
  { area: "Automation", note: "A dozen cron-driven pipelines guarded with flock: content generators with a Telegram approval step, nightly and weekly backups to Cloudflare R2, and health checks." },
  { area: "Ingress & network", note: "Caddy behind Cloudflare Tunnels, so no router ports are open. Tailscale links the server to my laptop, a Windows PC, an OCI instance and my phone. A custom network tracker handles DHCP and a captive portal." },
  { area: "Smart home & voice", note: "Home Assistant (21 integrations, 24 automations), Homebridge, Mosquitto MQTT, ESP32 controllers, and a local Wyoming voice stack: Whisper, Piper and openWakeWord." },
  { area: "Reliability", note: "Autoheal restarts unhealthy containers; unattended upgrades, chrony, sysstat and vnStat keep the host patched, in sync and measured." },
];

const INDEX = [
  { to: "/projects", title: "Projects", note: "Apps, tools and coursework, with source" },
  { to: "/skills", title: "Experience", note: "Roles, education, certifications, badges" },
  { to: "/blog", title: "Blog", note: "Issues I hit, and how I fixed them" },
  { to: "/toolbox", title: "Toolbox", note: "Tools and resources I actually use" },
];

export default function Home() {
  useDocumentMeta(SEO_CONFIG.home);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [stats, setStats] = useState<{ projects: number; certs: number } | null>(null);

  useEffect(() => {
    fetchSettings().then(setSettings);

    const loadStats = async () => {
      try {
        const [projects, certs] = await Promise.all([
          getSupabase().from("projects").select("id", { count: "exact", head: true }).eq("status", "published"),
          getSupabase().from("certs").select("id", { count: "exact", head: true }).eq("status", "published"),
        ]);
        setStats({ projects: projects.count ?? 0, certs: certs.count ?? 0 });
      } catch {
        // Supabase not configured or unreachable; hero still renders without live counts.
      }
    };
    loadStats();
  }, []);

  return (
    <div className="space-y-20 pb-8 sm:space-y-28">
      <section className="space-y-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div data-reveal className="flex items-center gap-4">
              <img
                src="/android-chrome-512x512.png"
                alt="Ghassan's memoji"
                width={96}
                height={96}
                className="h-20 w-20 shrink-0 object-contain transition-transform duration-300 hover:-rotate-6 hover:scale-110 sm:h-24 sm:w-24"
              />
              <p className="label leading-relaxed">
                Cairo, Egypt
                <br />
                <span className="inline-flex items-center gap-2 text-tone-green">
                  <span aria-hidden className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping bg-tone-green opacity-60" />
                    <span className="relative inline-flex h-2 w-2 bg-tone-green" />
                  </span>
                  {settings?.availability_status ?? "Available"}
                </span>
              </p>
            </div>

            <h1 className="font-display mt-8 text-[2.75rem] font-extrabold leading-[0.95] tracking-tight text-fg sm:text-7xl lg:text-[5.25rem]">
              <span className="mask-line" data-reveal="mask">
                <span>Ghassan</span>
              </span>
              <span className="mask-line" data-reveal="mask">
                <span>
                  Elgendy<span className="text-signal">.</span>
                </span>
              </span>
            </h1>

            <p data-reveal className="mt-8 max-w-xl text-lg leading-relaxed text-dim sm:text-xl">
              <span className="text-signal">Cloud, automation &amp; IT engineer.</span> I automate infrastructure and workflows
              on AWS, build and test <span className="text-fg">AI agents</span>, and keep systems running, from a
              homelab to the cloud.
            </p>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 bg-signal px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-fg"
              >
                See projects <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link to="/contact" className="link text-sm font-medium text-fg">
                Get in touch
              </Link>
            </div>
          </div>

          <div data-reveal className="min-w-0 lg:col-span-5">
            <PowerFeed />
          </div>
        </div>

        <dl data-reveal className="grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          <div className="border-b border-r border-line p-4 sm:p-5">
            <dt className="label">Shipped</dt>
            <dd className="mt-2">
              <Link to="/projects" className="group flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-signal">{stats ? stats.projects : "—"}</span>
                <span className="text-sm text-dim group-hover:text-fg">projects</span>
              </Link>
            </dd>
          </div>
          <div className="border-b border-r border-line p-4 sm:p-5">
            <dt className="label">Certified</dt>
            <dd className="mt-2">
              <Link to="/skills" className="group flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold text-tone-green">{stats ? stats.certs : "—"}</span>
                <span className="text-sm text-dim group-hover:text-fg">certifications</span>
              </Link>
            </dd>
          </div>
          <div className="border-b border-r border-line p-4 sm:p-5">
            <dt className="label">Focus</dt>
            <dd className="mt-2 text-sm text-fg">Cloud, automation, AI agents &amp; IT</dd>
          </div>
          <div className="border-b border-r border-line p-4 sm:p-5">
            <dt className="label">Education</dt>
            <dd className="mt-2 text-sm text-fg">B.Sc. Computer Science, Cairo University</dd>
          </div>
        </dl>
      </section>

      <Section index="01" label="About">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-dim">
          <p data-reveal>
            I graduated from <span className="text-fg">Cairo University</span> with a B.Sc. in Computer Science, majoring in
            Decision Support and Operations Research.
          </p>
          <p data-reveal>
            My day-to-day is making systems run themselves: infrastructure as code on AWS with Terraform, CI/CD
            pipelines, and Python and TypeScript scripts that connect APIs, webhooks and JSON between services.
          </p>
          <p data-reveal>
            I&apos;m the part-time <span className="text-fg">IT specialist at Servixa IT</span>: I run its self-hosted ERP,
            backups, networking and website, and I run an MCP server and an agent gateway I wrote so staff can work with the
            books from chat. Before that I spent a year in customer support at <span className="text-fg">noon</span>, so
            I&apos;m used to troubleshooting with a real person waiting, and to writing things down so the next person
            doesn&apos;t hit the same wall. I also taught cybersecurity at <span className="text-fg">iSchool</span>.
          </p>
          <p data-reveal>
            I build with and test <span className="text-fg">AI agents</span>. Sandbox Siege, my chaos-engineering harness,
            runs agents against a local AWS emulator and scores how they behave. I also run n8n workflows on Oracle
            Cloud&apos;s free tier. I like finding what breaks and explaining it clearly.
          </p>
        </div>
      </Section>

      <Section index="02" label="Stack">
        <dl className="border-t border-line">
          {STACK.map((group) => (
            <div key={group.area} data-reveal className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-medium text-fg">{group.area}</dt>
              <dd className="text-dim">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section index="03" label="Community">
        <div data-reveal className="max-w-2xl space-y-4">
          <h3 className="font-display text-2xl font-bold tracking-tight text-fg">
            AWS Student Builder Group <span className="text-signal">(SBG)</span>
          </h3>
          <p className="label">Lead · Cairo University · Oct 2026 – present</p>
          <p className="text-lg leading-relaxed text-dim">
            I started and lead the AWS Student Builder Group at Cairo University, a student community for learning cloud
            by building on AWS. I organize the sessions, keep the material hands-on, and help members get from first
            console login to something they&apos;ve actually deployed. I also built the group&apos;s content system: an
            automated calendar and posting pipeline with a Telegram approval step, so nothing goes out without a human
            seeing it.
          </p>
        </div>
      </Section>

      <Section index="04" label="Batcave">
        <p data-reveal className="max-w-2xl text-lg leading-relaxed text-dim">
          The Batcave is my homelab and my staging ground: real services, real traffic, and plenty of things that
          break. Most of the posts on the blog started as something that stopped working here.
        </p>
        <dl className="mt-6 border-t border-line">
          {HOMELAB.map((row) => (
            <div key={row.area} data-reveal className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-medium text-fg">{row.area}</dt>
              <dd className="text-dim">{row.note}</dd>
            </div>
          ))}
        </dl>
        <Link to="/blog" className="link mt-6 inline-block text-sm font-medium text-fg">
          Read the write-ups →
        </Link>
      </Section>

      <Section index="05" label="Index">
        <nav className="border-t border-line">
          {INDEX.map((item) => (
            <div key={item.to} data-reveal className="border-b border-line">
              <Link
                to={item.to}
                className="sweep group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 py-6 pr-2 sm:grid-cols-[18rem_minmax(0,1fr)_auto]"
              >
                <span className="font-display text-2xl font-bold tracking-tight text-fg transition-[color,padding] duration-300 group-hover:pl-3 group-hover:text-signal sm:text-4xl">
                  {item.title}
                </span>
                <span className="hidden text-sm text-dim sm:block">{item.note}</span>
                <span aria-hidden className="text-xl text-faint transition-transform group-hover:translate-x-1 group-hover:text-signal">
                  →
                </span>
              </Link>
            </div>
          ))}
        </nav>
      </Section>
    </div>
  );
}
