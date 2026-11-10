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
  { title: 'AI agents & automation', items: ['MCP servers', 'n8n', 'Agentic AI & LLM tool use', 'Vertex AI', 'Cursor, Claude, Antigravity', 'REST APIs, webhooks & JSON', 'ERP script automation', 'Zendesk / Zoho APIs'] },
  { title: 'Programming', items: ['Python', 'Bash', 'TypeScript / JavaScript', 'SQL'] },
  { title: 'Cloud & DevOps', items: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Oracle Cloud'] },
  { title: 'IT & security', items: ['Windows & Linux', 'Networking (DHCP, VPN, tunnels)', 'Self-hosted ERP (ERPNext)', 'Backups & recovery', 'Network security', 'OWASP', 'Windows hardening'] },
  { title: 'Frontend', items: ['React', 'TypeScript', 'Tailwind', 'UI/UX'] },
  { title: 'Languages', items: ['Arabic (native)', 'English (C2, EF SET 73/100)'] },
];

interface Role {
  title: string;
  period?: string;
  description: string;
}

interface Employer {
  company: string;
  period: string;
  place: string;
  roles: Role[];
}

// One entry per organisation: roles at the same place share a row.
const work: Employer[] = [
  {
    company: 'Edux Technology',
    period: 'Nov 2026 – Present',
    place: 'Cairo, Egypt',
    roles: [
      {
        title: 'Cloud Instructor & Automation Engineer',
        description:
          'Deliver AWS Cloud Practitioner and Solutions Architect Associate courses, built the 19-module Red Team curriculum, and build n8n and ERP script automations for internal operations.',
      },
    ],
  },
  {
    company: 'AWS Student Builder Group, Cairo University',
    period: 'Oct 2026 – Present',
    place: 'Cairo, Egypt',
    roles: [
      {
        title: 'Lead (volunteer)',
        description:
          'Started and lead the university AWS community: hands-on cloud sessions, and an automated content system that plans, generates and publishes posts with a Telegram preview where a person can veto or pause each one.',
      },
    ],
  },
  {
    company: 'Servixa IT',
    period: 'Dec 2025 – Present',
    place: 'Cairo, Egypt',
    roles: [
      {
        title: 'IT Specialist & Automation Engineer (part-time)',
        description:
          'Run IT for a managed-IT provider: self-hosted ERPNext with tested backups, an MCP server and agent gateway for the ERP, n8n automations, networking and the company website.',
      },
    ],
  },
  {
    company: 'iSchool',
    period: 'Aug 2025 – Jul 2026',
    place: 'Cairo, Egypt',
    roles: [
      {
        title: 'Cybersecurity Instructor',
        description:
          'Taught networking, security and ethical hacking labs to two cohorts (DECI and K–12) and administered the Linux lab infrastructure for 50+ students.',
      },
    ],
  },
  {
    company: 'noon',
    period: 'Feb 2024 – Jan 2025',
    place: 'Cairo, Egypt',
    roles: [
      {
        title: 'Process Improvement & Operations Specialist',
        description:
          'Engineered Zendesk–Zoho CRM API integrations that automated ticketing and cut incident handling time by 20% and resolution time by 25%, and wrote Python scripts for data processing and SLA reporting.',
      },
      {
        title: 'Retention Specialist',
        period: 'Jun 2024 – Jan 2025',
        description: 'Raised retention by tailoring solutions and working with product and billing teams on complex cases.',
      },
      {
        title: 'Escalation Specialist',
        period: 'Apr – Jun 2024',
        description: 'Owned critical escalations end to end, keeping customer satisfaction high.',
      },
      {
        title: 'Chat Support Agent',
        period: 'Feb – Apr 2024',
        description: 'Resolved 60+ chats a day at about 90% CSAT and wrote knowledge-base articles.',
      },
    ],
  },
];

const educationTimeline = [
  {
    program: "Bachelor's degree, Computer Science",
    school: 'Cairo University',
    period: 'Jun 2022 – Jun 2026 · Cairo, Egypt',
    description:
      'Decision Support and Operations Research. Google Developer Students Club. Focus on optimization and decision-making tools.',
  },
  {
    program: 'Cloud Architect Training Program',
    school: 'National Telecommunication Institute (NTI)',
    period: 'Jun 2025 – Oct 2025',
    description:
      'Built secure, scalable AWS infrastructure with Terraform: VPCs, load balancers, security groups and infrastructure audits.',
  },
  {
    program: 'Course, Sustainability Studies',
    school: 'INCO Academy',
    period: 'Jul 2025 – Oct 2025',
    description: 'Green digital skills and a green DevOps capstone.',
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
    <li data-reveal className="grid gap-2 border-b border-line py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <div className="font-mono text-xs leading-relaxed text-dim">
        <p>{dates}</p>
        {place && <p className="text-faint">{place}</p>}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-fg">
          {title} <span className="font-normal text-dim">· {org}</span>
        </h3>
        <p className="mt-1.5 max-w-2xl leading-relaxed text-dim">{description}</p>
      </div>
    </li>
  );
}

function EmployerRow({ employer }: { employer: Employer }) {
  return (
    <li data-reveal className="grid gap-2 border-b border-line py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <div className="font-mono text-xs leading-relaxed text-dim">
        <p>{employer.period}</p>
        <p className="text-faint">{employer.place}</p>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-fg">{employer.company}</h3>
        <ul className="mt-2 space-y-3">
          {employer.roles.map((role) => (
            <li key={role.title}>
              <p className="text-fg">
                {role.title}
                {role.period && <span className="font-mono text-xs text-faint"> · {role.period}</span>}
              </p>
              <p className="mt-0.5 max-w-2xl leading-relaxed text-dim">{role.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

// Credential artwork, or an issuer monogram when the image is missing or broken.
function CredentialArt({ src, issuer }: { src: string | null; issuer: string | null }) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        className="h-16 w-16 shrink-0 object-contain object-left"
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }
  const initials = (issuer || '?')
    .split(/[\s/&-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
  return (
    <span aria-hidden className="flex h-16 w-16 shrink-0 items-center justify-center border border-line font-display text-lg font-bold text-faint">
      {initials}
    </span>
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
    <div className="space-y-14 pb-8 sm:space-y-16">
      <PageHeader index="E" label="Experience" title="Work, certifications & study">
        Where I&apos;ve worked and led, the certifications behind the cloud and automation work, and what I studied.
      </PageHeader>

      <Section index="01" label="Work">
        <ol className="border-t border-line">
          {work.map((employer) => (
            <EmployerRow key={employer.company} employer={employer} />
          ))}
        </ol>
      </Section>

      <Section index="02" label="Certifications">
        {error && <p className="border border-red-500/40 p-4 text-sm text-red-300">{error}</p>}

        {loading && (
          <div aria-hidden className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-28 animate-pulse border-b border-r border-line" />
            ))}
          </div>
        )}

        {!loading && !error && certs.length + badges.length === 0 && <p className="text-dim">No certifications published yet.</p>}

        {!loading && badges.length > 0 && (
          <div>
            <h3 className="label mb-3">
              Badges <span className="ml-2 text-faint">{badges.length}</span>
            </h3>
            <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {badges.map((badge) => (
                <li key={`b-${badge.id}`} data-reveal className="border-b border-r border-line">
                  <a
                    href={badge.verify_url || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sweep group flex h-full min-h-[7rem] items-center gap-4 p-4"
                  >
                    <CredentialArt src={badge.image_url} issuer={badge.name} />
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug text-fg group-hover:text-signal">{badge.name}</span>
                      <span className="mt-1 block font-mono text-xs text-dim">{badge.verify_url ? 'Verify ↗' : 'Badge'}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!loading && certs.length > 0 && (
          <div className={badges.length > 0 ? 'mt-10' : undefined}>
            <h3 className="label mb-3">
              Certificates <span className="ml-2 text-faint">{certs.length}</span>
            </h3>
            <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((cert) => (
                <li key={`c-${cert.id}`} data-reveal className="border-b border-r border-line">
                  <button
                    type="button"
                    onClick={() => handleCertClick(cert)}
                    className="sweep group flex h-full min-h-[7rem] w-full items-center gap-4 p-4 text-left"
                  >
                    <CredentialArt src={cert.badge_url} issuer={cert.issuer} />
                    <span className="min-w-0">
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
          </div>
        )}
      </Section>

      <Section index="03" label="Education">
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

      <Section index="04" label="Skills">
        <dl className="border-t border-line">
          {skillGroups.map((group) => (
            <div key={group.title} data-reveal className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-medium text-fg">{group.title}</dt>
              <dd className="text-dim">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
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
