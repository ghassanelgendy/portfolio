import { useEffect, useState } from "react";
import ContactForm from "../components/ui/ContactForm";
import PageHeader from "../components/ui/PageHeader";
import { fetchSettings } from "../services/settings";
import { useDocumentMeta, SEO_CONFIG } from "../hooks/useDocumentMeta";
import type { Settings } from "../services/settings";

const PortalHub = () => {
  useDocumentMeta(SEO_CONFIG.contact);
  const [settings, setSettings] = useState<Settings | null>(null);
  useEffect(() => {
    fetchSettings().then(setSettings);
  }, []);

  const email = settings?.socials?.email || "info@ghassan.online";
  const channels = [
    { label: "Email", value: email, href: `mailto:${email}`, external: false },
    settings?.cv_url && { label: "Resume", value: "Download PDF", href: settings.cv_url, external: true },
    settings?.socials?.linkedin && { label: "LinkedIn", value: "ghassanelgendy", href: settings.socials.linkedin, external: true },
    settings?.socials?.github && { label: "GitHub", value: "ghassanelgendy", href: settings.socials.github, external: true },
  ].filter(Boolean) as { label: string; value: string; href: string; external: boolean }[];

  return (
    <div className="space-y-12 pb-8">
      <PageHeader index="C" label="Contact" title="Let's talk.">
        Hiring for a cloud or DevOps role, have a project, or want to compare notes on infrastructure? Write to me
        directly or use the form.
        {settings?.availability_status && (
          <span className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-fg">
            <span aria-hidden className="inline-block h-2 w-2 bg-signal" />
            {settings.availability_status}
          </span>
        )}
      </PageHeader>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
        <section className="lg:col-span-5">
          <h2 className="label mb-4">Direct</h2>
          <ul className="border-t border-line">
            {channels.map((channel) => (
              <li key={channel.label} data-reveal>
                <a
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="sweep group grid grid-cols-[6rem_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-line py-4 pl-1 pr-2"
                >
                  <span className="label">{channel.label}</span>
                  <span className="truncate text-fg transition-colors group-hover:text-signal">{channel.value}</span>
                  <span aria-hidden className="text-faint group-hover:text-signal">{channel.external ? "↗" : "→"}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section data-reveal className="lg:col-span-6 lg:col-start-7">
          <h2 className="label mb-4">Form</h2>
          <ContactForm />
        </section>
      </div>
    </div>
  );
};

export default PortalHub;
