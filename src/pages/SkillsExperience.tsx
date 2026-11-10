import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import Section from '../components/ui/Section';
import { Row, RowList, ListGroup } from '../components/ui/Row';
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
        <RowList>
          {work.map((employer) => (
            <Row
              key={employer.company}
              lead={
                <>
                  {employer.period}
                  <br />
                  <span className="text-faint/70">{employer.place}</span>
                </>
              }
              title={employer.company}
            >
              <span className="mt-2 block space-y-3">
                {employer.roles.map((role) => (
                  <span key={role.title} className="block">
                    <span className="block text-fg">
                      {role.title}
                      {role.period && <span className="font-mono text-xs text-faint"> · {role.period}</span>}
                    </span>
                    <span className="mt-0.5 block max-w-2xl leading-relaxed text-dim">{role.description}</span>
                  </span>
                ))}
              </span>
            </Row>
          ))}
        </RowList>
      </Section>

      <Section index="02" label="Certifications">
        {error && <p className="border border-red-500/40 p-4 text-sm text-red-300">{error}</p>}

        {loading && (
          <div aria-hidden className="border-t border-line">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse border-b border-line" />
            ))}
          </div>
        )}

        {!loading && !error && certs.length + badges.length === 0 && <p className="text-dim">No certifications published yet.</p>}

        {!loading && badges.length > 0 && (
          <ListGroup label="Badges" count={badges.length}>
            <RowList columns={2}>
              {badges.map((badge) => (
                <Row
                  key={`b-${badge.id}`}
                  lead={<CredentialArt src={badge.image_url} issuer={badge.name} />}
                  leadWidth="art"
                  compact
                  title={badge.name}
                  trail={badge.verify_url ? 'Verify ↗' : null}
                  href={badge.verify_url || undefined}
                  className="items-center"
                />
              ))}
            </RowList>
          </ListGroup>
        )}

        {!loading && certs.length > 0 && (
          <div className={badges.length > 0 ? 'mt-10' : undefined}>
            <ListGroup label="Certificates" count={certs.length}>
              <RowList columns={2}>
                {certs.map((cert) => (
                  <Row
                    key={`c-${cert.id}`}
                    lead={<CredentialArt src={cert.badge_url} issuer={cert.issuer} />}
                    leadWidth="art"
                    compact
                    title={cert.name}
                    meta={[cert.issuer || 'Certification', cert.issue_date && formatDate(cert.issue_date)].filter(Boolean).join(' · ')}
                    onClick={() => handleCertClick(cert)}
                    className="items-center"
                  />
                ))}
              </RowList>
            </ListGroup>
          </div>
        )}
      </Section>

      <Section index="03" label="Education">
        <RowList>
          {educationTimeline.map((item) => {
            const [dates, place] = item.period.split(' · ');
            return (
              <Row
                key={`${item.school}-${item.program}`}
                lead={
                  <>
                    {dates}
                    {place && (
                      <>
                        <br />
                        <span className="text-faint/70">{place}</span>
                      </>
                    )}
                  </>
                }
                title={item.program}
                description={item.description}
                meta={item.school}
              />
            );
          })}
        </RowList>
      </Section>

      <Section index="04" label="Skills">
        <RowList>
          {skillGroups.map((group) => (
            <Row
              key={group.title}
              lead={group.title}
              leadTone="strong"
              leadWidth="lg"
              description={group.items.join(', ')}
              className="py-4"
            />
          ))}
        </RowList>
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
