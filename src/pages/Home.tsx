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
            Computer Science graduate from <span className="text-fg">Cairo University</span> (2026). I automate and run
            systems: infrastructure as code on AWS, n8n workflows, and an MCP server with an agent gateway on a
            self-hosted ERP.
          </p>
          <p data-reveal>
            IT specialist at <span className="text-fg">Servixa IT</span>, instructor at{" "}
            <span className="text-fg">Edux</span>, and lead of the{" "}
            <span className="text-fg">AWS Student Builder Group</span> at Cairo University. Before that, support at noon
            and cybersecurity teaching at iSchool.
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

      <Section index="03" label="Index">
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
