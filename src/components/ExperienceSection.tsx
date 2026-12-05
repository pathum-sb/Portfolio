import { ArrowUpRight } from 'lucide-react';
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  RECOGNITIONS,
  type ProjectCaseStudy,
} from '../data/portfolio';

interface ExperienceSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  linkedProjectId?: string;
  credentialLinks?: { label: string; href: string }[];
}

export function ExperienceSection({ onSelectProject }: ExperienceSectionProps) {
  const entries: TimelineEntry[] = [
    ...EXPERIENCE.map((item) => ({
      id: item.id,
      period: item.period,
      title: item.role,
      organization: `${item.client} · ${item.location}`,
      description: item.summary,
      linkedProjectId: item.linkedProjectId,
    })),
    {
      id: 'edu-usj',
      period: PROFILE.education.period,
      title: 'BICT (Honours) in Software Technology',
      organization: `${PROFILE.education.institution} · GPA ${PROFILE.education.gpa} (${PROFILE.education.standing})`,
      description:
        'Third-year ICT honours undergraduate specializing in Software Technology, full-stack systems engineering, databases, AI integration, and embedded IoT.',
    },
    ...RECOGNITIONS.filter((r) => r.category === 'honour').map((r) => ({
      id: r.id,
      period: r.period,
      title: r.title,
      organization: `${r.organization} · ${r.credentialLabel}`,
      description: r.detail,
      linkedProjectId: r.id === 'cursor-buildathon' ? 'altera-simulation' : undefined,
      credentialLinks:
        r.id === 'ieeextreme-19'
          ? [
              {
                label: 'View IEEE Certificate',
                href: 'https://drive.google.com/file/d/1zMkWtAHpeGBwqldG6B4XH0pUDyrWunm8/view?usp=sharing',
              },
            ]
          : undefined,
    })),
    {
      id: 'ieee-volunteering',
      period: '09–10/2025',
      title: 'Region-10 Design & Japura Xtreme 2.0',
      organization: 'IEEE Region 10 (Asia-Pacific) · IEEE CS USJ',
      description:
        'Region-10 Design Team Member for IEEEXtreme 19.0 across Asia-Pacific, and Designing & Marketing Team Member for Japura Xtreme 2.0 at the University of Sri Jayewardenepura.',
      credentialLinks: [
        {
          label: 'Region-10 Design Credential',
          href: 'https://credsverse.com/credentials/c01f2c45-5813-421a-8a27-8cd08c867b04?preview=1',
        },
        {
          label: 'Japura Xtreme 2.0 Certificate',
          href: 'https://drive.google.com/file/d/1X0M6fxzeBsO8zwhAO9qdpm5bLendqTYY/view?usp=sharing',
        },
      ],
    },
  ];

  const handleOpenProject = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) onSelectProject(found);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="lp-pad pt-[clamp(76px,7.5vw,108px)] pb-[clamp(64px,7vw,112px)] border-t border-[rgba(236,234,228,0.08)]"
    >
      <div className="lp-kick mb-12">
        <i aria-hidden="true" />
        <b>04</b>
        <span id="experience-heading">Experience, education, honours &amp; credentials</span>
      </div>

      {/* Exact Leandro Puca 3-column .xgrid with bold acid dates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-14">
        {entries.map((entry, idx) => {
          const isLastTwoColSpan =
            idx === entries.length - 1 && entries.length % 3 === 2;
          return (
            <article
              key={entry.id}
              className={`flex flex-col ${isLastTwoColSpan ? 'md:col-span-2' : ''}`}
            >
              <span className="lp-font-d font-extrabold text-[30px] text-[var(--acid)] uppercase leading-none tabular-nums">
                {entry.period}
              </span>
              <h3 className="font-medium text-[22px] leading-[1.2] text-[var(--bone)] mt-3.5 mb-1">
                {entry.title}
              </h3>
              <span className="text-[15px] text-[var(--bone)]/70">{entry.organization}</span>
              <p className="text-[15px] leading-[1.58] text-[var(--smoke)] mt-2.5 max-w-[40ch]">
                {entry.description}
              </p>

              {entry.linkedProjectId && (
                <button
                  type="button"
                  onClick={() => handleOpenProject(entry.linkedProjectId!)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[14px] text-[var(--acid)] hover:text-[var(--bone)] transition-colors self-start cursor-pointer"
                >
                  <span>Inspect case study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}

              {entry.credentialLinks && entry.credentialLinks.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  {entry.credentialLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] text-[var(--acid)] hover:text-[var(--bone)] transition-colors cursor-pointer"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
