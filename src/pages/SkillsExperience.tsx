import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import { useDocumentMeta, SEO_CONFIG } from '../hooks/useDocumentMeta';
import { probeImage, probeImages, reservedImageStyle, type ImageSize } from '../lib/imageProbe';

interface Cert {
  id: string;
  name: string;
  issuer: string | null;
  issue_date: string | null;
  expires_at: string | null;
  badge_url: string | null;
  verify_url: string | null;
  tags: string[];
  status: 'draft' | 'published';
  sort_order: number | null;
  created_at: string;
}

interface Badge {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  verify_url: string | null;
  status: 'draft' | 'published';
  sort_order: number | null;
  created_at: string;
}

interface SkillGroup {
  title: string;
  items: string[];
}

const skillGroups: SkillGroup[] = [
  { title: 'Cloud & DevOps', items: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Oracle Cloud'] },
  { title: 'Automation & AI agents', items: ['Python', 'TypeScript / JavaScript', 'n8n', 'MCP servers', 'REST APIs & JSON', 'Webhooks', 'Agentic AI', 'LLM tooling'] },
  { title: 'IT & support', items: ['Windows & Linux', 'Troubleshooting', 'Networking (DHCP, VPN, tunnels)', 'Self-hosted ERP (ERPNext)', 'Backups & recovery', 'Technical documentation', 'Customer support'] },
  { title: 'Security', items: ['Linux', 'Network security', 'OWASP', 'OSINT', 'Scripting', 'SysAdmin', 'Windows hardening'] },
  { title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'UI/UX'] },
  { title: 'Tools', items: ['Git', 'Figma', 'VS Code', 'Jira'] },
];

const experienceTimeline = [
  {
    role: 'IT Specialist (part-time)',
    company: 'Servixa IT',
    period: 'Dec 2025 – Present · Egypt',
    description:
      'Run IT and software for a managed-IT provider: a self-hosted ERPNext deployment with automated backups and a tested restore path, an MCP server and agent gateway that let staff work with quotations, invoices and statements from chat, the company website with lead capture, and the network and monitoring behind it.',
  },
  {
    role: 'Lead, AWS Student Builder Group (SBG)',
    company: 'Cairo University',
    period: 'Oct 2026 – Present · Cairo, Egypt',
    description:
      'Started and lead the AWS Student Builder Group: organize hands-on cloud sessions, guide members from their first AWS account to deployed projects, and run its content system, an automated pipeline that plans a content calendar, generates posts and publishes to Instagram and LinkedIn, with every post previewed in Telegram where a person can veto or pause it.',
  },
  {
    role: 'K-12 Cybersecurity Course Instructor',
    company: 'iSchool',
    period: 'Feb 2026 – Apr 2026 · Cairo, Egypt',
    description:
      'Designed and taught K–12-friendly cybersecurity sessions, simplifying complex topics like digital safety, passwords, and basic threat awareness into interactive activities and guided labs.',
  },
  {
    role: 'DECI Cybersecurity Course Instructor',
    company: 'iSchool',
    period: 'Aug 2025 – Jan 2026 · Cairo, Egypt',
    description:
      'Deliver interactive cybersecurity sessions for two student levels, covering online safety, network security, ethical hacking concepts, and hands-on Linux command-line practice.',
  },
  {
    role: 'Retention Specialist',
    company: 'noon',
    period: 'Jun 2024 – Jan 2025 · Egypt',
    description:
      'Increased customer retention by tailoring solutions, proactively resolving pain points, and collaborating with product and billing teams on complex cases.',
  },
  {
    role: 'Escalation Specialist',
    company: 'noon',
    period: 'Apr 2024 – Jun 2024 · Al Jizah, Egypt',
    description:
      'Managed critical customer escalations end-to-end, improving processes to reduce average resolution time by 15% while maintaining high customer satisfaction.',
  },
  {
    role: 'Chat Support Agent',
    company: 'noon',
    period: 'Feb 2024 – Apr 2024 · Al Jizah, Egypt',
    description:
      'Troubleshot and resolved 60+ live chat tickets per day with around 90% CSAT, and documented fixes in the internal knowledge base so recurring issues were quicker to solve.',
  },
];

const educationTimeline = [
  {
    program: "Bachelor's degree, Computer Science",
    school: 'Cairo University',
    period: 'Jun 2022 – Jun 2026 · Cairo, Egypt',
    description:
      'Specialized in Decision Support and Operations Research. Activities: Google Developer Students Club. Focus on optimization techniques and strategic decision-making tools.',
  },
  {
    program: 'Diploma of Education',
    school: 'National Telecommunication Institute (NTI)',
    period: 'Jul 2025 – Nov 2025',
    description:
      'Built secure, scalable AWS cloud infrastructure using Terraform (IaC). Collaborated on VPCs, load balancers, security groups, and infrastructure audits for compliance and cost optimization.',
  },
  {
    program: 'Course, Sustainability Studies',
    school: 'INCO Academy',
    period: 'Jul 2025 – Oct 2025',
    description:
      'Green digital skills training. Worked on digital sustainability projects, studied internet energy use, completed workshops on green digital practices, and built a green DevOps-focused capstone.',
  },
];

// "Feb 2026 – Apr 2026 · Cairo, Egypt" -> ["Feb 2026 – Apr 2026", "Cairo, Egypt"]
function splitPeriod(period: string) {
  const [dates, place] = period.split(' · ');
  return { dates, place };
}

function TimelineRow({ period, title, org, description }: { period: string; title: string; org: string; description: string }) {
  const { dates, place } = splitPeriod(period);
  return (
    <li data-reveal className="grid gap-2 border-b border-line py-6 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <div className="font-mono text-xs leading-relaxed text-dim">
        <p>{dates}</p>
        {place && <p className="text-faint">{place}</p>}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-fg">
          {title} <span className="font-normal text-dim">· {org}</span>
        </h3>
        <p className="mt-2 max-w-2xl leading-relaxed text-dim">{description}</p>
      </div>
    </li>
  );
}

const SkillsExperience = () => {
  useDocumentMeta(SEO_CONFIG.skills);
  const [certs, setCerts] = useState<Cert[]>([]);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCert, setSelectedCert] = useState<{ cert: Cert; imageSize: ImageSize | null } | null>(null);
  const [isCertModalClosing, setIsCertModalClosing] = useState(false);

  const handleCertClick = useCallback(async (cert: Cert) => {
    // A missing or broken certificate image counts as no image, decided before the dialog opens
    const [imageSize] = cert.badge_url ? await probeImages([cert.badge_url]) : [null];
    setSelectedCert({ cert, imageSize });
    setIsCertModalClosing(false);
  }, []);

  const handleCloseCertModal = useCallback(() => {
    setIsCertModalClosing(true);
  }, []);

  const handleCertModalClosed = useCallback(() => {
    setSelectedCert(null);
    setIsCertModalClosing(false);
  }, []);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseCertModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert, handleCloseCertModal]);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        if (!supabase) {
          throw new Error('Supabase client not configured');
        }

        const [certsResult, badgesResult] = await Promise.all([
          supabase
            .from('certs')
            .select('*')
            .eq('status', 'published')
            .order('sort_order', { ascending: true, nullsFirst: false })
            .order('issue_date', { ascending: false, nullsFirst: false }),
          supabase
            .from('badges')
            .select('*')
            .eq('status', 'published')
            .order('sort_order', { ascending: true, nullsFirst: false })
            .order('created_at', { ascending: false }),
        ]);

        if (certsResult.error) throw certsResult.error;
        if (badgesResult.error) throw badgesResult.error;

        setCerts(certsResult.data || []);
        // Warm the image checks so the certificate dialog opens instantly
        ((certsResult.data || []) as Cert[]).forEach((cert) => cert.badge_url && probeImage(cert.badge_url));
        setBadges(badgesResult.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load skills data');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-16 pb-8 sm:space-y-20">
      <PageHeader index="E" label="Experience" title="Work, study & certifications">
        Where I&apos;ve worked and led, what I studied, and the certifications behind the cloud, automation and security work.
      </PageHeader>

      <Section index="01" label="Work">
        <ol className="border-t border-line">
          {experienceTimeline.map((item) => (
            <TimelineRow
              key={`${item.company}-${item.role}`}
              period={item.period}
              title={item.role}
              org={item.company}
              description={item.description}
            />
          ))}
        </ol>
      </Section>

      <Section index="02" label="Education">
        <ol className="border-t border-line">
          {educationTimeline.map((item) => (
            <TimelineRow
              key={`${item.school}-${item.program}`}
              period={item.period}
              title={item.program}
              org={item.school}
              description={item.description}
            />
          ))}
        </ol>
      </Section>

      <Section index="03" label="Skills">
        <dl className="border-t border-line">
          {skillGroups.map((group) => (
            <div key={group.title} data-reveal className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-medium text-fg">{group.title}</dt>
              <dd className="text-dim">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section index="04" label="Certifications">
        {error && <p className="border border-red-500/40 p-4 text-sm text-red-300">{error}</p>}

        {loading && (
          <div aria-hidden className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-40 animate-pulse border-b border-r border-line" />
            ))}
          </div>
        )}

        {!loading && !error && certs.length === 0 && <p className="text-dim">No certifications published yet.</p>}

        {!loading && certs.length > 0 && (
          <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {certs.map((cert) => (
              <li key={cert.id} data-reveal className="border-b border-r border-line">
                <button
                  type="button"
                  onClick={() => handleCertClick(cert)}
                  className="sweep group flex h-full min-h-[10rem] w-full flex-col gap-5 p-5 text-left"
                >
                  {cert.badge_url && (
                    <img
                      src={cert.badge_url}
                      alt=""
                      className="h-16 w-auto max-w-[8rem] object-contain object-left"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <span className="mt-auto">
                    <span className="block font-medium leading-snug text-fg group-hover:text-signal">{cert.name}</span>
                    <span className="mt-1 block font-mono text-xs text-dim">
                      {cert.issuer || 'Certification'}
                      {cert.issue_date && <> · {formatDate(cert.issue_date)}</>}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section index="05" label="Badges">
        {!loading && badges.length === 0 && <p className="text-dim">No badges published yet.</p>}

        {badges.length > 0 && (
          <ul className="border-t border-line">
            {badges.map((badge) => (
              <li key={badge.id} data-reveal className="border-b border-line">
                <a
                  href={badge.verify_url || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep group flex items-center gap-5 py-4 pl-2"
                >
                  {badge.image_url && (
                    <img
                      src={badge.image_url}
                      alt=""
                      className="h-12 w-12 shrink-0 object-contain"
                      loading="lazy"
                      onError={(e) => {
                        // Broken badge art counts as no art
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg group-hover:text-signal">{badge.name}</span>
                    {badge.description && <span className="mt-0.5 text-sm text-dim line-clamp-1">{badge.description}</span>}
                  </span>
                  {badge.verify_url && <span className="label hidden shrink-0 group-hover:text-signal sm:block">Verify ↗</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {selectedCert && (
        <CertModal
          cert={selectedCert.cert}
          imageSize={selectedCert.imageSize}
          onClose={handleCloseCertModal}
          onClosed={handleCertModalClosed}
          isClosing={isCertModalClosing}
        />
      )}
    </div>
  );
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  });
}

function CertModal({
  cert,
  imageSize,
  onClose,
  onClosed,
  isClosing,
}: {
  cert: Cert;
  imageSize: ImageSize | null;
  onClose: () => void;
  onClosed: () => void;
  isClosing: boolean;
}) {
  const expired = cert.expires_at ? new Date(cert.expires_at) < new Date() : false;

  return (
    <Modal onClose={onClose} onClosed={onClosed} isClosing={isClosing} labelledBy="cert-modal-title" className="max-w-2xl">
      {cert.badge_url && imageSize && (
        <div className="flex items-center justify-center border-b border-line bg-black p-8 pt-14 sm:p-12 sm:pt-14">
          <img
            src={cert.badge_url}
            alt={cert.name}
            style={reservedImageStyle(imageSize)}
            className="max-h-[420px] max-w-full object-contain"
          />
        </div>
      )}
      <div className="p-6 pt-14 sm:p-8 sm:pt-14">
        {cert.issuer && <p className="label">{cert.issuer}</p>}
        <h2 id="cert-modal-title" className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          {cert.name}
        </h2>
        <dl className="mt-6 border-t border-line text-sm">
          {cert.issue_date && (
            <div className="grid grid-cols-[7rem_1fr] border-b border-line py-3">
              <dt className="label pt-0.5">Issued</dt>
              <dd className="text-fg">{formatDate(cert.issue_date)}</dd>
            </div>
          )}
          {cert.expires_at && (
            <div className="grid grid-cols-[7rem_1fr] border-b border-line py-3">
              <dt className="label pt-0.5">{expired ? 'Expired' : 'Expires'}</dt>
              <dd className={expired ? 'text-red-300' : 'text-fg'}>{formatDate(cert.expires_at)}</dd>
            </div>
          )}
          {cert.tags && cert.tags.length > 0 && (
            <div className="grid grid-cols-[7rem_1fr] border-b border-line py-3">
              <dt className="label pt-0.5">Topics</dt>
              <dd className="font-mono text-xs leading-relaxed text-dim">{cert.tags.join(' · ')}</dd>
            </div>
          )}
        </dl>
        {cert.verify_url && (
          <a
            href={cert.verify_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-signal px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-fg"
          >
            Verify credential <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </Modal>
  );
}

export default SkillsExperience;
