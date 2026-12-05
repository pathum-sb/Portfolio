import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, Play, X } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolio';
import { getNextAndPrevProject } from '../utils/portfolioLogic';

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const { prev, next } = getNextAndPrevProject(PROJECTS, project.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[90] overflow-x-hidden overflow-y-auto bg-[var(--bg)]"
    >
      <div className="relative w-full min-h-full max-w-[920px] mx-auto px-5 sm:px-[clamp(24px,4vw,52px)] py-6 sm:py-10 flex flex-col">
        <div className="flex items-center justify-between gap-3 pb-5 sm:pb-6 border-b border-[rgba(236,234,228,0.1)]">
          <div className="lp-kick min-w-0">
            <i aria-hidden="true" />
            <b>{project.index}</b>
            <span className="truncate">{project.categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="shrink-0 inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 text-[13px] sm:text-[14px] text-[var(--bone)] bg-[var(--panel)] border border-[rgba(236,234,228,0.14)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 sm:pt-8 pb-6 sm:pb-8 border-b border-[rgba(236,234,228,0.1)]">
          <p className="text-[13px] sm:text-[14px] text-[var(--smoke)] mb-3 break-words">
            {project.locationOrContext} · {project.caseStudyPeriod ?? project.period}
          </p>
          <h2
            id="case-study-title"
            className={
              project.caseStudyTitle
                ? 'lp-disp text-[clamp(28px,6.5vw,42px)] sm:text-[clamp(36px,4.2vw,52px)] leading-[1.04] text-[var(--bone)] break-words'
                : 'lp-disp text-[clamp(36px,10.5vw,52px)] sm:text-[clamp(52px,7vw,96px)] text-[var(--bone)] break-words'
            }
          >
            {project.caseStudyTitle ?? project.title}
          </h2>
          {!project.caseStudySections && (
            <p className="mt-4 text-[17px] sm:text-[20px] leading-[1.35] text-[var(--bone)]/90 max-w-[54ch] break-words">
              {project.subtitle}
            </p>
          )}

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[rgba(236,234,228,0.08)]">
            <div>
              <span className="block text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)]">
                Role
              </span>
              <span className="mt-1 block text-[15px] text-[var(--bone)]">{project.role}</span>
            </div>
            <div>
              <span className="block text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)]">
                Delivery Scope
              </span>
              <span className="mt-1 block text-[15px] text-[var(--bone)]">
                {project.caseStudyDeliveryScope ?? project.team}
              </span>
            </div>
            <div>
              <span className="block text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)]">
                {project.caseStudyStatus ? 'Status' : 'Primary Outcome'}
              </span>
              <span className="mt-1 block text-[15px] text-[var(--acid)] font-semibold">
                {project.caseStudyStatus ?? project.impactMetric}
              </span>
            </div>
          </div>
        </div>

        <div className="py-6 sm:py-8 space-y-7 sm:space-y-8 border-b border-[rgba(236,234,228,0.1)]">
          {project.caseStudySections ? (
            project.caseStudySections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h3 className="lp-font-d font-extrabold text-[20px] sm:text-[24px] uppercase tracking-[0.02em] text-[var(--acid)]">
                  {section.heading}
                </h3>

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[var(--bone)]/90 break-words"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bulletsHeading && (
                  <p className="text-[14.5px] sm:text-[15.5px] font-semibold text-[var(--bone)] pt-1">
                    {section.bulletsHeading}
                  </p>
                )}

                {section.bullets && (
                  <ul className="space-y-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[var(--bone)]/90">
                    {section.bullets.map((item) => (
                      <li key={item} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3">
                        <span aria-hidden="true" className="text-[var(--acid)] font-bold">
                          —
                        </span>
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.subsections && (
                  <div className="space-y-6 pt-1">
                    {section.subsections.map((sub) => (
                      <div
                        key={sub.heading}
                        className="space-y-2.5 pl-4 border-l border-[rgba(236,234,228,0.14)]"
                      >
                        <h4 className="text-[15.5px] sm:text-[16.5px] font-semibold text-[var(--bone)]">
                          {sub.heading}
                        </h4>
                        {sub.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-[14px] sm:text-[15px] leading-[1.65] text-[var(--smoke)] break-words"
                          >
                            {paragraph}
                          </p>
                        ))}
                        {sub.bullets && (
                          <ul className="space-y-2 text-[14px] sm:text-[15px] leading-[1.6] text-[var(--smoke)]">
                            {sub.bullets.map((item) => (
                              <li key={item} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3">
                                <span aria-hidden="true" className="text-[var(--dim)]">
                                  /
                                </span>
                                <span className="min-w-0 break-words">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))
          ) : (
            <>
              <div>
                <h3 className="lp-font-d font-extrabold text-[22px] sm:text-[26px] uppercase tracking-[0.02em] text-[var(--acid)] mb-4">
                  Delivered Outcomes
                </h3>
                <ul className="space-y-3 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[var(--bone)]/90">
                  {project.highlights.map((item) => (
                    <li key={item} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3">
                      <span aria-hidden="true" className="text-[var(--acid)] font-bold">
                        —
                      </span>
                      <span className="min-w-0 break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="lp-font-d font-extrabold text-[22px] sm:text-[26px] uppercase tracking-[0.02em] text-[var(--bone)] mb-4">
                  Engineering &amp; Architecture Notes
                </h3>
                <ul className="space-y-3 text-[14px] sm:text-[15px] leading-[1.6] text-[var(--smoke)]">
                  {project.architectureNotes.map((note) => (
                    <li key={note} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3">
                      <span aria-hidden="true" className="text-[var(--dim)]">
                        /
                      </span>
                      <span className="min-w-0 break-words">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          <div>
            <h3 className="text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)] mb-2">
              {project.caseStudySections ? 'Technologies & Architecture' : 'Technologies Used'}
            </h3>
            <p className="text-[14px] sm:text-[15px] leading-[1.7] text-[var(--bone)] break-words">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        <div className="pt-6 mt-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4">
          {project.repoUrl || project.demoUrl ? (
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-[var(--acid)] text-[var(--bg)] text-[14px] font-semibold hover:bg-[var(--bone)] transition-colors"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] text-[var(--bone)] text-[14px] font-semibold hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors"
                >
                  <Play className="w-4 h-4 shrink-0" />
                  <span>Demo Video</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              )}
            </div>
          ) : project.disclaimer ? (
            <p className="inline-flex items-start sm:items-center gap-2.5 px-4 py-2.5 bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] text-[13px] sm:text-[13.5px] leading-[1.45] text-[var(--smoke)] max-w-full sm:max-w-[44ch]">
              <Lock className="w-4 h-4 text-[var(--acid)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>{project.disclaimer}</span>
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            {prev && (
              <button
                type="button"
                onClick={() => onSelectProject(prev)}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 max-w-full min-w-0 text-[13px] sm:text-[14px] text-[var(--bone)] bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate">{prev.title}</span>
              </button>
            )}
            {next && (
              <button
                type="button"
                onClick={() => onSelectProject(next)}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 max-w-full min-w-0 text-[13px] sm:text-[14px] text-[var(--bone)] bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <span className="truncate">{next.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
