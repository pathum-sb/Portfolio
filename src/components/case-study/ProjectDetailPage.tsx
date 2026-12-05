import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Lock,
  Maximize2,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  getAdjacentCaseStudies,
  shouldShowMediumCta,
  type CaseStudyImage,
  type EngineeringCaseStudy,
} from '../../data/caseStudies';
import { SiteFooter } from '../SiteFooter';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { AltEraRecognitionCard } from './AltEraDiagrams';
import { CaseStudyHeader } from './CaseStudyHeader';
import { FeatureShowcase } from './FeatureShowcase';
import { HeroCrossoverStage } from './HeroCrossoverStage';
import { WorkflowSchematic } from './WorkflowSchematic';

interface ProjectDetailPageProps {
  study: EngineeringCaseStudy;
  onBackToProjects: () => void;
  onNavigateCaseStudy: (slug: EngineeringCaseStudy['slug']) => void;
}

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function ProjectDetailPage({
  study,
  onBackToProjects,
  onNavigateCaseStudy,
}: ProjectDetailPageProps) {
  const prefersReduced = useReducedMotion();
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [heroZoomImage, setHeroZoomImage] = useState<CaseStudyImage | null>(null);

  const { prev, next } = getAdjacentCaseStudies(study.slug);
  const showMediumCta = shouldShowMediumCta(study.fullCaseStudyCta.mediumArticleUrl);
  const hasHighlights = study.highlights.length > 0;
  const hasContributions = Boolean(study.contributions);
  const hasImpact =
    !hasContributions &&
    (Boolean(study.impact.subheading) ||
      study.impact.paragraphs.length > 0 ||
      study.impact.metrics.length > 0);
  const hasChallengeAndOutcome = Boolean(study.challengeAndOutcome);
  const hasApproach = study.approach.paragraphs.length > 0 || (study.approach.principles?.length ?? 0) > 0;
  const isSolutionFirst = study.sectionOrder === 'solution-first';

  // Compute sequential section numbers depending on which optional chapters are active
  const deliverablesTitle = study.sectionTitles?.deliverables ?? 'Engineering the Solution';
  const architectureTitle = study.sectionTitles?.architecture ?? 'System Architecture';
  const finalThoughtsTitle = study.sectionTitles?.finalThoughts ?? 'Final Thoughts';

  const solutionSectionIndex = hasChallengeAndOutcome
    ? '04'
    : isSolutionFirst
      ? '05'
      : hasHighlights
        ? '08'
        : '07';
  const architectureSectionIndex = hasChallengeAndOutcome
    ? '05'
    : isSolutionFirst
      ? '06'
      : '05';
  const impactSectionIndex = hasChallengeAndOutcome
    ? '06'
    : isSolutionFirst
      ? hasHighlights
        ? '08'
        : '07'
      : hasHighlights
        ? '07'
        : '06';
  const hasEngineeringChallenges = Boolean(
    study.engineeringChallenges && study.engineeringChallenges.length > 0
  );
  const stackSectionIndex = hasChallengeAndOutcome
    ? hasImpact || hasContributions || hasEngineeringChallenges
      ? '07'
      : '06'
    : hasHighlights
      ? '09'
      : '08';
  const finalThoughtsSectionIndex = hasChallengeAndOutcome
    ? hasImpact || hasContributions || hasEngineeringChallenges
      ? '08'
      : '07'
    : '09';

  const leftHeaderAnim = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, x: -96 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: false, amount: 0.18 },
        transition: { duration: 0.9, ease: REVEAL_EASE },
      };

  const rightContentAnim = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 90 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false, amount: 0.12 },
        transition: { duration: 0.9, delay: 0.08, ease: REVEAL_EASE },
      };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    titleRef.current?.focus({ preventScroll: true });
    setHeroZoomImage(null);
  }, [study.slug]);

  useEffect(() => {
    if (!heroZoomImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHeroZoomImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [heroZoomImage]);

  const heroHeaderContent = (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: REVEAL_EASE }}
    >
      <div className="lp-kick mb-6">
        <i aria-hidden="true" />
        <b>{study.index}</b>
        <span className="!text-[var(--acid)]">{study.hero.category}</span>
      </div>

      <h1
        id="case-study-hero-title"
        ref={titleRef}
        tabIndex={-1}
        className="lp-disp text-[clamp(52px,13vw,148px)] text-[var(--bone)] leading-[0.86] focus:outline-none"
      >
        {study.hero.title}
      </h1>

      <div className="mt-8 sm:mt-12 pt-7 border-t border-[rgba(236,234,228,0.1)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <p className="text-[22px] sm:text-[28px] lg:text-[32px] font-medium leading-[1.22] tracking-[-0.015em] text-[var(--bone)] max-w-[34ch]">
            {study.hero.tagline}
          </p>
          {study.hero.description && (
            <p className="text-[16px] sm:text-[17.5px] leading-[1.65] text-[var(--smoke)] max-w-[58ch]">
              {study.hero.description}
            </p>
          )}
          {study.hero.secondaryDescription && (
            <p className="text-[15.5px] leading-[1.65] text-[var(--bone)]/80 max-w-[58ch]">
              {study.hero.secondaryDescription}
            </p>
          )}
          {study.hero.links && study.hero.links.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {study.hero.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    link.variant === 'secondary'
                      ? 'inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] text-[var(--bone)] text-[14px] font-semibold hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors'
                      : 'inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--acid)] text-[var(--bg)] text-[14px] font-semibold hover:bg-[var(--bone)] transition-colors'
                  }
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
          {study.disclaimer && (
            <p className="pt-1 inline-flex items-start sm:items-center gap-2 text-[12.5px] text-[var(--smoke)]">
              <Lock
                className="w-3.5 h-3.5 text-[var(--acid)] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span>{study.disclaimer}</span>
            </p>
          )}
        </div>

        <dl className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-5 self-start">
          {study.hero.meta.map((item) => (
            <div
              key={item.label}
              className="border-t border-[rgba(236,234,228,0.1)] pt-3 min-w-0"
            >
              <dt className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                {item.label}
              </dt>
              <dd
                className={`mt-1 text-[14.5px] sm:text-[15px] leading-[1.35] break-words ${
                  item.label === 'Status' || item.label === 'Role'
                    ? 'text-[var(--acid)] font-semibold'
                    : 'text-[var(--bone)] font-medium'
                }`}
              >
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--bone)]">
      <CaseStudyHeader
        projectIndex={study.index}
        projectTitle={study.hero.title}
        sectionOrder={study.sectionOrder}
        hasImpact={hasImpact}
        hasContributions={hasContributions}
        hasFinalThoughts={Boolean(study.finalThoughts)}
        onBackToProjects={onBackToProjects}
      />

      <main id="case-study-content" className="pt-[68px]">
        {/* SECTION 01 — PROJECT HERO */}
        {study.hero.screenshots && study.hero.screenshots.length > 0 ? (
          <section aria-labelledby="case-study-hero-title">
            <HeroCrossoverStage
              screenshots={study.hero.screenshots}
              onSelectImage={setHeroZoomImage}
            >
              {heroHeaderContent}
            </HeroCrossoverStage>
          </section>
        ) : (
          <section
            aria-labelledby="case-study-hero-title"
            className="lp-pad pt-[clamp(48px,6vw,96px)] pb-[clamp(56px,7vw,104px)]"
          >
            {heroHeaderContent}

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: REVEAL_EASE }}
              className="mt-12 sm:mt-16"
            >
              {study.hero.screenshot ? (
                <figure className="cs-frame bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] overflow-hidden group">
                  <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-[rgba(236,234,228,0.08)] bg-[rgba(9,9,10,0.6)]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-2 h-2 bg-[var(--acid)] shrink-0" aria-hidden="true" />
                      <span className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--bone)] truncate">
                        {study.hero.title} · Production Application Interface
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setHeroZoomImage(study.hero.screenshot!)}
                      aria-label={`Inspect ${study.hero.title} hero screenshot full size`}
                      className="inline-flex items-center gap-1.5 lp-font-mono text-[11.5px] uppercase tracking-[0.07em] text-[var(--smoke)] hover:text-[var(--acid)] transition-colors cursor-pointer shrink-0"
                    >
                      <span>Expand</span>
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setHeroZoomImage(study.hero.screenshot!)}
                    className="block w-full text-left bg-[var(--bg)] cursor-zoom-in overflow-hidden"
                    aria-label={`Open full-screen preview: ${study.hero.screenshot.alt}`}
                  >
                    <img
                      src={study.hero.screenshot.src}
                      alt={study.hero.screenshot.alt}
                      fetchPriority="high"
                      decoding="async"
                      className="block w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.008]"
                    />
                  </button>

                  <figcaption className="px-4 sm:px-6 py-3.5 border-t border-[rgba(236,234,228,0.08)] text-[13px] text-[var(--smoke)]">
                    {study.hero.screenshot.caption}
                  </figcaption>
                </figure>
              ) : study.hero.schematicId ? (
                <WorkflowSchematic schematicId={study.hero.schematicId} />
              ) : null}
            </motion.div>
          </section>
        )}

        {/* SECTION 02 — PROJECT OVERVIEW */}
        <section
          id="overview"
          aria-labelledby="section-overview-title"
          className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              {...leftHeaderAnim}
              className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
            >
              <div className="lp-kick mb-4">
                <i aria-hidden="true" />
                <b>02</b>
                <span>Project Overview</span>
              </div>
              <h2
                id="section-overview-title"
                className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
              >
                Overview
              </h2>
            </motion.div>

            <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-8">
              {study.overview.subheading && (
                <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                  {study.overview.subheading}
                </p>
              )}

              <div className="space-y-4 text-[16.5px] sm:text-[17.5px] leading-[1.68] text-[var(--bone)]/88 max-w-[64ch]">
                {study.overview.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {study.overview.roles && study.overview.roles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                  {study.overview.roles.map((roleItem) => (
                    <div
                      key={roleItem.role}
                      className="p-5 bg-[var(--panel)]/65 border border-[rgba(236,234,228,0.1)]"
                    >
                      <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)] mb-3">
                        {roleItem.role}
                      </h3>
                      <ul className="space-y-2 text-[14px] leading-[1.55] text-[var(--bone)]/88">
                        {roleItem.capabilities.map((cap) => (
                          <li key={cap} className="grid grid-cols-[12px_minmax(0,1fr)] gap-2">
                            <span aria-hidden="true" className="text-[var(--acid)]">
                              —
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {study.overview.deliverables && study.overview.deliverables.length > 0 && (
                <div className="pt-4 space-y-3 max-w-[64ch]">
                  <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                    Deliverables
                  </h3>
                  <ol className="border-t border-[rgba(236,234,228,0.1)] divide-y divide-[rgba(236,234,228,0.08)]">
                    {study.overview.deliverables.map((item, idx) => (
                      <li
                        key={item}
                        className="py-3 grid grid-cols-[36px_minmax(0,1fr)] gap-3 items-baseline"
                      >
                        <span className="lp-font-mono text-[12.5px] font-semibold text-[var(--acid)]">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="text-[15px] leading-[1.55] text-[var(--bone)]/90">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {study.overview.closingParagraph && (
                <p className="text-[16px] leading-[1.68] text-[var(--smoke)] max-w-[64ch]">
                  {study.overview.closingParagraph}
                </p>
              )}

              {study.overview.metrics.length > 0 && (
                <div className="pt-8 border-t border-[rgba(236,234,228,0.1)]">
                  {study.overview.metricsHeading && (
                    <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)] mb-5">
                      {study.overview.metricsHeading}
                    </h3>
                  )}
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      study.overview.metrics.length >= 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'
                    } gap-6`}
                  >
                    {study.overview.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="border-t border-[var(--acid)]/50 pt-4 bg-[var(--panel)]/45 p-5 border border-[rgba(236,234,228,0.08)]"
                      >
                        <p className="lp-font-d font-black text-[clamp(34px,3.8vw,48px)] leading-[0.95] text-[var(--acid)] uppercase">
                          {metric.value}
                        </p>
                        <p className="mt-2.5 text-[15px] font-semibold text-[var(--bone)] leading-[1.35]">
                          {metric.label}
                        </p>
                        {metric.context && (
                          <p className="mt-1.5 text-[13px] text-[var(--smoke)] leading-[1.5]">
                            {metric.context}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* SECTION 03 — COMPACT CHALLENGE & OUTCOME (HERMS-style) OR SEPARATE CHALLENGE + APPROACH */}
        {study.challengeAndOutcome ? (
          <section
            id="challenge-outcome"
            aria-labelledby="section-challenge-outcome-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                {...leftHeaderAnim}
                className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
              >
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>03</b>
                  <span>The Challenge &amp; Outcome</span>
                </div>
                <h2
                  id="section-challenge-outcome-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  The Challenge &amp; Outcome
                </h2>
              </motion.div>

              <motion.div
                {...rightContentAnim}
                className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
              >
                <article className="border-t border-[rgba(236,234,228,0.12)] pt-5 space-y-4">
                  <span className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
                    01 · The Challenge
                  </span>
                  {study.challengeAndOutcome.challengeHeading && (
                    <h3 className="text-[20px] sm:text-[22px] font-semibold leading-[1.25] text-[var(--bone)]">
                      {study.challengeAndOutcome.challengeHeading}
                    </h3>
                  )}
                  <div className="space-y-3.5 text-[15.5px] leading-[1.68] text-[var(--smoke)]">
                    {study.challengeAndOutcome.challengeParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>

                <article className="border-t border-[var(--acid)]/55 pt-5 space-y-4">
                  <span className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
                    02 · {study.challengeAndOutcome.outcomeHeading}
                  </span>
                  {study.challengeAndOutcome.outcomeSubheading && (
                    <h3 className="text-[20px] sm:text-[22px] font-semibold leading-[1.25] text-[var(--bone)]">
                      {study.challengeAndOutcome.outcomeSubheading}
                    </h3>
                  )}
                  <div className="space-y-3.5 text-[15.5px] leading-[1.68] text-[var(--bone)]/90">
                    {study.challengeAndOutcome.outcomeParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              </motion.div>
            </div>
          </section>
        ) : (
          <>
            {/* SECTION 03 — THE CHALLENGE */}
            <section
              id="challenge"
              aria-labelledby="section-challenge-title"
              className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <motion.div
                  {...leftHeaderAnim}
                  className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
                >
                  <div className="lp-kick mb-4">
                    <i aria-hidden="true" />
                    <b>03</b>
                    <span>The Challenge</span>
                  </div>
                  <h2
                    id="section-challenge-title"
                    className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                  >
                    The Challenge
                  </h2>
                </motion.div>

                <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
                  <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                    {study.challenge.subheading}
                  </p>

                  <div className="space-y-3.5 text-[16px] leading-[1.68] text-[var(--smoke)] max-w-[64ch]">
                    {study.challenge.introParagraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.1)]">
                    {study.challenge.bottlenecks.map((item, idx) => {
                      const key = typeof item === 'string' ? item : item.title;
                      return (
                        <li
                          key={key}
                          className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-4 border-b border-[rgba(236,234,228,0.08)] text-[15px] leading-[1.55] text-[var(--bone)]/90"
                        >
                          <span className="lp-font-mono text-[12px] text-[var(--acid)] pt-0.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          {typeof item === 'string' ? (
                            <span>{item}</span>
                          ) : (
                            <div>
                              <p className="font-semibold text-[var(--bone)]">{item.title}</p>
                              <p className="mt-1 text-[14px] text-[var(--smoke)] leading-[1.55]">
                                {item.description}
                              </p>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  {(study.challenge.closingParagraphs?.length ??
                    (study.challenge.closingParagraph ? 1 : 0)) > 0 && (
                    <div className="pt-2 pl-5 border-l-2 border-[var(--acid)] space-y-2.5 max-w-[62ch]">
                      {study.challenge.closingHeading && (
                        <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                          {study.challenge.closingHeading}
                        </h3>
                      )}
                      {(study.challenge.closingParagraphs ?? [study.challenge.closingParagraph]).map(
                        (paragraph) => (
                          <p
                            key={paragraph}
                            className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-[var(--bone)]"
                          >
                            {paragraph}
                          </p>
                        )
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            </section>

            {/* SECTION 04 — MY APPROACH */}
            {hasApproach && (
              <section
                id="approach"
                aria-labelledby="section-approach-title"
                className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <motion.div
                    {...leftHeaderAnim}
                    className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
                  >
                    <div className="lp-kick mb-4">
                      <i aria-hidden="true" />
                      <b>04</b>
                      <span>My Approach</span>
                    </div>
                    <h2
                      id="section-approach-title"
                      className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                    >
                      My Approach
                    </h2>
                  </motion.div>

                  <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
                    <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                      {study.approach.subheading}
                    </p>

                    <div className="space-y-4 text-[16.5px] leading-[1.7] text-[var(--bone)]/88 max-w-[64ch]">
                      {study.approach.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    {study.approach.principles && study.approach.principles.length > 0 && (
                      <div className="pt-4 space-y-4">
                        {study.approach.principlesHeading && (
                          <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                            {study.approach.principlesHeading}
                          </h3>
                        )}
                        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.1)]">
                          {study.approach.principles.map((principle, idx) => (
                            <li
                              key={principle.title}
                              className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-4 border-b border-[rgba(236,234,228,0.08)]"
                            >
                              <span className="lp-font-mono text-[12px] text-[var(--acid)] pt-0.5">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              <div>
                                <p className="text-[15.5px] font-semibold text-[var(--bone)]">
                                  {principle.title}
                                </p>
                                <p className="mt-1 text-[14px] text-[var(--smoke)] leading-[1.55]">
                                  {principle.description}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {study.approach.closingParagraph && (
                      <p className="pt-2 pl-5 border-l-2 border-[var(--acid)] text-[16px] sm:text-[17px] font-medium leading-[1.6] text-[var(--bone)] max-w-[62ch]">
                        {study.approach.closingParagraph}
                      </p>
                    )}
                  </motion.div>
                </div>
              </section>
            )}
          </>
        )}

        {/* SOLUTION-FIRST: Section 05 Engineering the Solution */}
        {isSolutionFirst && (
          <section
            id="solution"
            aria-labelledby="section-solution-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/25 overflow-x-clip"
          >
            <div className="mb-10 sm:mb-14 pb-8 border-b border-[rgba(236,234,228,0.08)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <motion.div {...leftHeaderAnim}>
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>{solutionSectionIndex}</b>
                  <span>{deliverablesTitle}</span>
                </div>
                <h2
                  id="section-solution-title"
                  className="lp-disp text-[clamp(40px,6.2vw,84px)] text-[var(--bone)]"
                >
                  {deliverablesTitle}
                </h2>
              </motion.div>
              <motion.div
                {...rightContentAnim}
                className="space-y-2 max-w-[48ch]"
              >
                {study.solutionIntro ? (
                  <>
                    <p className="text-[17px] font-medium leading-[1.35] text-[var(--bone)]">
                      {study.solutionIntro.subheading}
                    </p>
                    {study.solutionIntro.description && (
                      <p className="text-[15px] leading-[1.6] text-[var(--smoke)]">
                        {study.solutionIntro.description}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-[15px] leading-[1.6] text-[var(--smoke)]">
                    Key operational modules engineered around real store workflows, device
                    traceability, and database-level financial accuracy.
                  </p>
                )}
              </motion.div>
            </div>

            {study.technicalDetails && study.technicalDetails.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {study.technicalDetails.map((detail) => (
                  <article
                    key={detail.title}
                    className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)]/65 p-5 space-y-3"
                  >
                    <h3 className="text-[17px] font-semibold text-[var(--bone)] leading-[1.25]">
                      {detail.title}
                    </h3>
                    {detail.description && (
                      <p className="text-[14.5px] leading-[1.65] text-[var(--smoke)]">
                        {detail.description}
                      </p>
                    )}
                    {detail.items && detail.items.length > 0 && (
                      <ul className="space-y-2.5 text-[14px] leading-[1.55] text-[var(--smoke)]">
                        {detail.items.map((item) => (
                          <li key={item.label} className="flex items-start gap-2">
                            <span className="text-[var(--acid)] shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>
                              <strong className="text-[var(--bone)] font-semibold">
                                {item.label}
                              </strong>{' '}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <FeatureShowcase features={study.features} />
            )}
          </section>
        )}

        {/* SYSTEM ARCHITECTURE */}
        <section
          id="architecture"
          aria-labelledby="section-architecture-title"
          className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/25 overflow-x-clip"
        >
          <motion.div {...leftHeaderAnim} className="mb-10 sm:mb-12">
            <div className="lp-kick mb-4">
              <i aria-hidden="true" />
              <b>{architectureSectionIndex}</b>
              <span>{architectureTitle}</span>
            </div>
            <h2
              id="section-architecture-title"
              className="lp-disp text-[clamp(40px,6.2vw,84px)] text-[var(--bone)]"
            >
              {architectureTitle}
            </h2>
          </motion.div>

          <motion.div {...rightContentAnim}>
            <ArchitectureDiagram architecture={study.architecture} />
          </motion.div>
        </section>

        {/* SECTION 06 — ENGINEERING HIGHLIGHTS (Optional) */}
        {hasHighlights && (
          <section
            id="highlights"
            aria-labelledby="section-highlights-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                {...leftHeaderAnim}
                className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
              >
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>06</b>
                  <span>Engineering Highlights</span>
                </div>
                <h2
                  id="section-highlights-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  Engineering Highlights
                </h2>
              </motion.div>

              <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
                {study.highlightsSubheading && (
                  <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[46ch]">
                    {study.highlightsSubheading}
                  </p>
                )}
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.1)]">
                  {study.highlights.map((item, idx) => {
                    const key = typeof item === 'string' ? item : item.title;
                    return (
                      <li
                        key={key}
                        className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-4 border-b border-[rgba(236,234,228,0.08)] text-[15px] leading-[1.55] text-[var(--bone)]/92"
                      >
                        <span className="lp-font-mono text-[12px] text-[var(--acid)] pt-0.5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {typeof item === 'string' ? (
                          <span>{item}</span>
                        ) : (
                          <div>
                            <p className="font-semibold text-[var(--bone)]">{item.title}</p>
                            <p className="mt-1 text-[14px] text-[var(--smoke)] leading-[1.55]">
                              {item.description}
                            </p>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </motion.div>
            </div>
          </section>
        )}

        {/* MY ENGINEERING CONTRIBUTION (Optional) */}
        {study.contributions && (
          <section
            id="contribution"
            aria-labelledby="section-contribution-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                {...leftHeaderAnim}
                className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
              >
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>{impactSectionIndex}</b>
                  <span>My Engineering Contribution</span>
                </div>
                <h2
                  id="section-contribution-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  My Engineering Contribution
                </h2>
              </motion.div>

              <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
                <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                  {study.contributions.subheading}
                </p>
                <p className="text-[16px] leading-[1.68] text-[var(--smoke)] max-w-[64ch]">
                  {study.contributions.intro}
                </p>

                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.1)]">
                  {study.contributions.items.map((item, idx) => (
                    <li
                      key={item.title}
                      className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-4 border-b border-[rgba(236,234,228,0.08)]"
                    >
                      <span className="lp-font-mono text-[12px] text-[var(--acid)] pt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-[15.5px] font-semibold text-[var(--bone)]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[14px] text-[var(--smoke)] leading-[1.55]">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          </section>
        )}

        {/* BUSINESS IMPACT */}
        {hasImpact && (
          <section
            id="impact"
            aria-labelledby="section-impact-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
          >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              {...leftHeaderAnim}
              className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
            >
              <div className="lp-kick mb-4">
                <i aria-hidden="true" />
                <b>{impactSectionIndex}</b>
                <span>Business Impact</span>
              </div>
              <h2
                id="section-impact-title"
                className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
              >
                Business Impact
              </h2>
            </motion.div>

            <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-8">
              <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                {study.impact.subheading}
              </p>

              {study.impact.metrics.length > 0 && (
                <div className="space-y-4">
                  {study.impact.metricsHeading && (
                    <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      {study.impact.metricsHeading}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {study.impact.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-5 bg-[var(--panel)] border border-[rgba(236,234,228,0.1)]"
                      >
                        <p className="lp-font-d font-black text-[clamp(32px,3.6vw,46px)] leading-[0.95] text-[var(--acid)] uppercase">
                          {metric.value}
                        </p>
                        <p className="mt-2.5 text-[14.5px] font-semibold text-[var(--bone)]">
                          {metric.label}
                        </p>
                        {metric.context && (
                          <p className="mt-1 text-[12.5px] text-[var(--smoke)] leading-[1.45]">
                            {metric.context}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3.5 text-[16px] leading-[1.68] text-[var(--bone)]/88 max-w-[64ch]">
                {study.impact.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {study.impact.outcomes.length > 0 && (
                <div>
                  <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)] mb-3">
                    {study.impact.outcomesHeading ?? 'Key Outcomes'}
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.1)]">
                    {study.impact.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="grid grid-cols-[16px_minmax(0,1fr)] gap-3 py-3.5 border-b border-[rgba(236,234,228,0.08)] text-[15px] leading-[1.55] text-[var(--bone)]/92"
                      >
                        <span aria-hidden="true" className="text-[var(--acid)] font-bold">
                          —
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {study.impact.resultParagraph && (
                <div className="pt-2 pl-5 border-l-2 border-[var(--acid)] space-y-1.5 max-w-[62ch]">
                  {study.impact.resultHeading && (
                    <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      {study.impact.resultHeading}
                    </h3>
                  )}
                  <p className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-[var(--bone)]">
                    {study.impact.resultParagraph}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </section>
        )}
        {!isSolutionFirst && (
          <section
            id="solution"
            aria-labelledby="section-solution-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
          >
            <div className="mb-10 sm:mb-14 pb-8 border-b border-[rgba(236,234,228,0.08)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <motion.div {...leftHeaderAnim}>
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>{solutionSectionIndex}</b>
                  <span>{deliverablesTitle}</span>
                </div>
                <h2
                  id="section-solution-title"
                  className="lp-disp text-[clamp(40px,6.2vw,84px)] text-[var(--bone)]"
                >
                  {deliverablesTitle}
                </h2>
              </motion.div>
              <motion.div
                {...rightContentAnim}
                className="space-y-2 max-w-[48ch]"
              >
                {study.solutionIntro ? (
                  <>
                    <p className="text-[17px] font-medium leading-[1.35] text-[var(--bone)]">
                      {study.solutionIntro.subheading}
                    </p>
                    {study.solutionIntro.description && (
                      <p className="text-[15px] leading-[1.6] text-[var(--smoke)]">
                        {study.solutionIntro.description}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-[15px] leading-[1.6] text-[var(--smoke)]">
                    Key operational modules engineered around real store workflows, device
                    traceability, and database-level financial accuracy.
                  </p>
                )}
              </motion.div>
            </div>

            {study.technicalDetails && study.technicalDetails.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {study.technicalDetails.map((detail) => (
                  <article
                    key={detail.title}
                    className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)]/65 p-5 space-y-3"
                  >
                    <h3 className="text-[17px] font-semibold text-[var(--bone)] leading-[1.25]">
                      {detail.title}
                    </h3>
                    {detail.description && (
                      <p className="text-[14.5px] leading-[1.65] text-[var(--smoke)]">
                        {detail.description}
                      </p>
                    )}
                    {detail.items && detail.items.length > 0 && (
                      <ul className="space-y-2.5 text-[14px] leading-[1.55] text-[var(--smoke)]">
                        {detail.items.map((item) => (
                          <li key={item.label} className="flex items-start gap-2">
                            <span className="text-[var(--acid)] shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>
                              <strong className="text-[var(--bone)] font-semibold">
                                {item.label}
                              </strong>{' '}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <FeatureShowcase features={study.features} />
            )}
          </section>
        )}

        {/* ENGINEERING CHALLENGES & SOLUTIONS (Optional) */}
        {study.engineeringChallenges && study.engineeringChallenges.length > 0 && (
          <section
            id="engineering-challenges"
            aria-labelledby="section-eng-challenges-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                {...leftHeaderAnim}
                className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
              >
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>06</b>
                  <span>Engineering Challenges</span>
                </div>
                <h2
                  id="section-eng-challenges-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  Challenges &amp; Solutions
                </h2>
              </motion.div>

              <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-4">
                {study.engineeringChallenges.map((item, idx) => (
                  <article
                    key={item.title}
                    className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)]/65 p-5 sm:p-6 space-y-3"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="lp-font-mono text-[12px] font-semibold text-[var(--acid)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-[17px] sm:text-[18px] font-semibold text-[var(--bone)] leading-[1.25]">
                        {item.title}
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[rgba(236,234,228,0.08)]">
                      <div className="space-y-1">
                        <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                          Challenge
                        </span>
                        <p className="text-[14px] leading-[1.6] text-[var(--smoke)]">
                          {item.challenge}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
                          Solution
                        </span>
                        <p className="text-[14px] leading-[1.6] text-[var(--bone)]/90">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* TECHNOLOGY STACK */}
        <section
          id="stack"
          aria-labelledby="section-stack-title"
          className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <motion.div
              {...leftHeaderAnim}
              className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
            >
              <div className="lp-kick mb-4">
                <i aria-hidden="true" />
                <b>{stackSectionIndex}</b>
                <span>Technology Stack</span>
              </div>
              <h2
                id="section-stack-title"
                className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
              >
                Technology Stack
              </h2>
            </motion.div>

            <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
              {study.techStackSubheading && (
                <p className="text-[20px] sm:text-[24px] font-medium leading-[1.3] text-[var(--bone)] max-w-[46ch]">
                  {study.techStackSubheading}
                </p>
              )}
              <div className="border-t border-[rgba(236,234,228,0.1)] divide-y divide-[rgba(236,234,228,0.08)]">
                {study.techStack.map((group) => (
                  <div
                    key={group.category}
                    className="py-5 grid grid-cols-1 sm:grid-cols-[210px_minmax(0,1fr)] gap-3 sm:gap-6 items-baseline"
                  >
                    <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      {group.category}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <li
                          key={tech}
                          className="px-3 py-1.5 text-[14px] text-[var(--bone)] bg-[var(--panel)] border border-[rgba(236,234,228,0.1)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* FINAL THOUGHTS (Optional) */}
        {study.finalThoughts && (
          <section
            id="final-thoughts"
            aria-labelledby="section-final-thoughts-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(64px,8vw,116px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div
                {...leftHeaderAnim}
                className="lg:col-span-4 lg:sticky lg:top-[108px] lg:self-start"
              >
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>{finalThoughtsSectionIndex}</b>
                  <span>{finalThoughtsTitle}</span>
                </div>
                <h2
                  id="section-final-thoughts-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  {finalThoughtsTitle}
                </h2>
              </motion.div>

              <motion.div {...rightContentAnim} className="lg:col-span-8 space-y-6">
                <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[44ch]">
                  {study.finalThoughts.subheading}
                </p>
                {study.finalThoughts.paragraphs.length > 0 && (
                  <div className="space-y-4 text-[16.5px] leading-[1.7] text-[var(--bone)]/88 max-w-[62ch]">
                    {study.finalThoughts.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {study.finalThoughts.bulletPoints &&
                  study.finalThoughts.bulletPoints.length > 0 && (
                    <ul className="space-y-3 text-[16px] leading-[1.68] text-[var(--bone)]/88 max-w-[62ch]">
                      {study.finalThoughts.bulletPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="text-[var(--acid)] shrink-0 mt-0.5" aria-hidden="true">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                {study.finalThoughts.learnings && study.finalThoughts.learnings.length > 0 && (
                  <div className="pt-4 space-y-4 max-w-[66ch]">
                    <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                      {study.finalThoughts.learningsHeading ?? 'What I Learned'}
                    </h3>
                    <ol className="border-t border-[rgba(236,234,228,0.1)] divide-y divide-[rgba(236,234,228,0.08)]">
                      {study.finalThoughts.learnings.map((item, idx) => (
                        <li
                          key={item}
                          className="py-4 grid grid-cols-[38px_minmax(0,1fr)] gap-4 items-baseline"
                        >
                          <span className="lp-font-mono text-[13px] font-semibold text-[var(--acid)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p className="text-[15.5px] leading-[1.65] text-[var(--bone)]/90">
                            {item}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {study.finalThoughts.statementParagraphs &&
                  study.finalThoughts.statementParagraphs.length > 0 && (
                    <div className="pt-2 pl-5 border-l-2 border-[var(--acid)] space-y-2.5 max-w-[62ch]">
                      {study.finalThoughts.statementHeading && (
                        <h3 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--acid)]">
                          {study.finalThoughts.statementHeading}
                        </h3>
                      )}
                      {study.finalThoughts.statementParagraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-[16px] sm:text-[17px] font-medium leading-[1.6] text-[var(--bone)]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                {study.finalThoughts.links && study.finalThoughts.links.length > 0 && (
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {study.finalThoughts.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          link.variant === 'secondary'
                            ? 'inline-flex items-center gap-2 px-5 py-3 bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] text-[var(--bone)] text-[14px] font-semibold hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors'
                            : 'inline-flex items-center gap-2 px-5 py-3 bg-[var(--acid)] text-[var(--bg)] text-[14px] font-semibold hover:bg-[var(--bone)] transition-colors'
                        }
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </section>
        )}

        {/* PROJECT RECOGNITION (Optional) */}
        {study.recognition && (
          <section
            id="recognition"
            aria-labelledby="section-recognition-title"
            className="lp-pad scroll-mt-[68px] py-[clamp(56px,7vw,96px)] border-t border-[rgba(236,234,228,0.08)] bg-[var(--panel)]/30 overflow-x-clip"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <motion.div {...leftHeaderAnim} className="lg:col-span-4">
                <div className="lp-kick mb-4">
                  <i aria-hidden="true" />
                  <b>08</b>
                  <span>Project Recognition</span>
                </div>
                <h2
                  id="section-recognition-title"
                  className="lp-disp text-[clamp(38px,5.2vw,68px)] text-[var(--bone)]"
                >
                  Recognition
                </h2>
              </motion.div>
              <motion.div {...rightContentAnim} className="lg:col-span-8">
                <AltEraRecognitionCard
                  title={study.recognition.title}
                  event={study.recognition.event}
                  team={study.recognition.team}
                />
              </motion.div>
            </div>
          </section>
        )}

        {/* SECTION 10 — FULL CASE STUDY CTA (Hidden until a valid Medium article URL is configured) */}
        {showMediumCta && (
          <section
            aria-labelledby="section-medium-cta-title"
            className="lp-pad py-[clamp(56px,7vw,96px)] border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
          >
            <div className="p-7 sm:p-10 lg:p-14 bg-[var(--panel)] border border-[rgba(236,234,228,0.14)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div {...leftHeaderAnim} className="lg:col-span-8 space-y-3">
                <div className="lp-kick">
                  <i aria-hidden="true" />
                  <b>10</b>
                  <span>Full Case Study</span>
                </div>
                <h2
                  id="section-medium-cta-title"
                  className="text-[24px] sm:text-[32px] font-semibold leading-[1.2] text-[var(--bone)] max-w-[34ch]"
                >
                  {study.fullCaseStudyCta.heading}
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[var(--smoke)] max-w-[58ch]">
                  {study.fullCaseStudyCta.description}
                </p>
              </motion.div>

              <motion.div {...rightContentAnim} className="lg:col-span-4 flex lg:justify-end">
                <a
                  href={study.fullCaseStudyCta.mediumArticleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[var(--acid)] text-[var(--bg)] text-[14.5px] font-semibold hover:bg-[var(--bone)] transition-colors"
                >
                  <span>{study.fullCaseStudyCta.buttonLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </motion.div>
            </div>
          </section>
        )}

        {/* SECTION 11 — PROJECT NAVIGATION & EXISTING FOOTER */}
        <section
          aria-label="Project navigation"
          className="lp-pad pt-[clamp(56px,7vw,96px)] pb-10 border-t border-[rgba(236,234,228,0.08)] overflow-x-clip"
        >
          <motion.div
            {...leftHeaderAnim}
            className="flex flex-wrap items-center justify-between gap-4 mb-6"
          >
            <span className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)]">
              Continue Exploring
            </span>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                onBackToProjects();
              }}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--bone)] hover:text-[var(--acid)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
              <span>All Projects</span>
            </a>
          </motion.div>

          <motion.div
            {...rightContentAnim}
            className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-[rgba(236,234,228,0.1)] divide-y md:divide-y-0 md:divide-x divide-[rgba(236,234,228,0.1)]"
          >
            {prev ? (
              <a
                href={`/projects/${prev.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCaseStudy(prev.slug);
                }}
                data-cursor-label="Read"
                className="group py-8 md:pr-8 flex flex-col justify-between gap-4 hover:bg-[var(--panel)]/40 transition-colors"
              >
                <span className="inline-flex items-center gap-2 lp-font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)] group-hover:text-[var(--acid)] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous Case Study · {prev.index}</span>
                </span>
                <div>
                  <span className="block lp-disp text-[clamp(34px,5vw,60px)] text-[var(--bone)] group-hover:text-[var(--acid)] transition-colors">
                    {prev.hero.title}
                  </span>
                  <span className="mt-2 block text-[14px] text-[var(--smoke)]">
                    {prev.hero.category}
                  </span>
                </div>
              </a>
            ) : (
              <div className="hidden md:block" aria-hidden="true" />
            )}

            {next ? (
              <a
                href={`/projects/${next.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCaseStudy(next.slug);
                }}
                data-cursor-label="Read"
                className="group py-8 md:pl-8 flex flex-col justify-between gap-4 md:items-end md:text-right hover:bg-[var(--panel)]/40 transition-colors"
              >
                <span className="inline-flex items-center gap-2 lp-font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)] group-hover:text-[var(--acid)] transition-colors">
                  <span>Next Case Study · {next.index}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block lp-disp text-[clamp(34px,5vw,60px)] text-[var(--bone)] group-hover:text-[var(--acid)] transition-colors">
                    {next.hero.title}
                  </span>
                  <span className="mt-2 block text-[14px] text-[var(--smoke)]">
                    {next.hero.category}
                  </span>
                </div>
              </a>
            ) : (
              <div className="hidden md:block" aria-hidden="true" />
            )}
          </motion.div>

          <SiteFooter className="mt-[clamp(48px,6vw,88px)]" />
        </section>
      </main>

      {/* Hero Screenshot Lightbox */}
      {heroZoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${study.hero.title} full-size screenshot`}
          onClick={() => setHeroZoomImage(null)}
          className="fixed inset-0 z-[100] bg-[rgba(9,9,10,0.94)] backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1360px] max-h-[92vh] flex flex-col border border-[rgba(236,234,228,0.16)] bg-[var(--panel)] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[rgba(236,234,228,0.1)]">
              <span className="text-[13px] text-[var(--smoke)] truncate">
                {heroZoomImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setHeroZoomImage(null)}
                aria-label="Close expanded screenshot"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-[var(--bone)] border border-[rgba(236,234,228,0.14)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer shrink-0"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto bg-[var(--bg)] p-2 sm:p-4">
              <img
                src={heroZoomImage.src}
                alt={heroZoomImage.alt}
                className="block w-full h-auto max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
