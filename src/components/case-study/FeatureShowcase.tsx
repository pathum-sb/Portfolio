import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CaseStudyFeature, CaseStudyImage } from '../../data/caseStudies';
import { WorkflowSchematic } from './WorkflowSchematic';

interface FeatureShowcaseProps {
  features: CaseStudyFeature[];
}

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function FeatureShowcase({ features }: FeatureShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [lightboxImage, setLightboxImage] = useState<CaseStudyImage | null>(null);

  useEffect(() => {
    if (!lightboxImage) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxImage]);

  return (
    <>
      <div className="divide-y divide-[rgba(236,234,228,0.08)]">
        {features.map((feature, idx) => {
          const isReversed = idx % 2 === 1;

          return (
            <article
              key={feature.index}
              className="py-12 sm:py-16 lg:py-20 first:pt-4 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Narrative Column — sticky on desktop so topic stays pinned while visual/workflow scrolls */}
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : isReversed
                      ? { opacity: 0, y: 88 }
                      : { opacity: 0, x: -88 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.85, delay: isReversed ? 0.08 : 0, ease: REVEAL_EASE }}
                className={`lg:col-span-5 min-w-0 flex flex-col lg:sticky lg:top-[108px] lg:self-start ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="lp-font-d font-extrabold text-[26px] text-[var(--acid)] leading-none tabular-nums">
                    {feature.index}
                  </span>
                  <span className="lp-font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--smoke)]">
                    Feature Module
                  </span>
                </div>

                <h3 className="text-[24px] sm:text-[28px] font-semibold leading-[1.18] tracking-[-0.015em] text-[var(--bone)]">
                  {feature.title}
                </h3>

                {feature.subheading && (
                  <p className="mt-2.5 text-[16.5px] sm:text-[18px] font-medium leading-[1.35] text-[var(--bone)]/92">
                    {feature.subheading}
                  </p>
                )}

                {feature.paragraphs.length > 0 && (
                  <div className="mt-5 space-y-3.5 text-[15.5px] leading-[1.68] text-[var(--bone)]/85">
                    {feature.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}

                {feature.implementedItems && feature.implementedItems.length > 0 && (
                  <ul className="mt-5 space-y-3 text-[15.5px] leading-[1.65] text-[var(--bone)]/88">
                    {feature.implementedItems.map((item) => {
                      const entry = typeof item === 'string' ? { text: item } : item;
                      return (
                        <li key={entry.text} className="space-y-2">
                          <div className="flex items-start gap-2.5">
                            <span className="text-[var(--acid)] shrink-0 mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{entry.text}</span>
                          </div>
                          {entry.subItems && entry.subItems.length > 0 && (
                            <ul className="pl-6 space-y-1.5 text-[14.5px] leading-[1.6] text-[var(--smoke)]">
                              {entry.subItems.map((sub) => (
                                <li key={sub.text} className="flex items-start gap-2">
                                  <span className="text-[var(--acid)]/80 shrink-0" aria-hidden="true">
                                    ·
                                  </span>
                                  <span>
                                    {sub.label && (
                                      <strong className="text-[var(--bone)] font-semibold mr-1.5">
                                        {sub.label}
                                      </strong>
                                    )}
                                    {sub.text}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}

                {!feature.workflowSteps && !feature.hideProblemSolutionBenefit && (
                  <dl className="mt-7 border-t border-[rgba(236,234,228,0.1)] divide-y divide-[rgba(236,234,228,0.08)]">
                    <div className="py-3 grid grid-cols-[92px_minmax(0,1fr)] gap-3">
                      <dt className="lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)] pt-0.5">
                        Problem
                      </dt>
                      <dd className="text-[13.5px] leading-[1.5] text-[var(--smoke)]">
                        {feature.problemLabel}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-[92px_minmax(0,1fr)] gap-3">
                      <dt className="lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--acid)] pt-0.5">
                        Solution
                      </dt>
                      <dd className="text-[13.5px] leading-[1.5] text-[var(--bone)]/90">
                        {feature.solutionLabel}
                      </dd>
                    </div>
                    <div className="py-3 grid grid-cols-[92px_minmax(0,1fr)] gap-3">
                      <dt className="lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)] pt-0.5">
                        Benefit
                      </dt>
                      <dd className="text-[13.5px] leading-[1.5] text-[var(--bone)]/90">
                        {feature.benefitLabel}
                      </dd>
                    </div>
                  </dl>
                )}
              </motion.div>

              {/* Visual / Screenshot Column */}
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : isReversed
                      ? { opacity: 0, x: -88 }
                      : { opacity: 0, x: 88 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.85, delay: isReversed ? 0 : 0.08, ease: REVEAL_EASE }}
                className={`lg:col-span-7 min-w-0 space-y-5 ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                {feature.screenshot ? (
                  <>
                    <figure className="cs-frame bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] overflow-hidden group">
                      <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-2.5 border-b border-[rgba(236,234,228,0.08)] bg-[rgba(9,9,10,0.55)]">
                        <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                          Application Screenshot · {feature.index}
                        </span>
                        <button
                          type="button"
                          onClick={() => setLightboxImage(feature.screenshot!)}
                          aria-label={`Inspect ${feature.title} screenshot full size`}
                          className="inline-flex items-center gap-1.5 text-[11.5px] lp-font-mono uppercase tracking-[0.06em] text-[var(--bone)] hover:text-[var(--acid)] transition-colors cursor-pointer"
                        >
                          <span>Expand</span>
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setLightboxImage(feature.screenshot!)}
                        className="block w-full text-left bg-[var(--bg)] cursor-zoom-in overflow-hidden"
                        aria-label={`Open full-screen preview: ${feature.screenshot.alt}`}
                      >
                        <img
                          src={feature.screenshot.src}
                          alt={feature.screenshot.alt}
                          loading="lazy"
                          decoding="async"
                          className="block w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                        />
                      </button>

                      {feature.screenshot.caption && (
                        <figcaption className="px-4 sm:px-5 py-3 border-t border-[rgba(236,234,228,0.08)] text-[12.5px] leading-[1.5] text-[var(--smoke)]">
                          {feature.screenshot.caption}
                        </figcaption>
                      )}
                    </figure>

                    {feature.showSchematicWithScreenshot && (
                      <WorkflowSchematic
                        schematicId={feature.schematicId}
                        codeOverride={`FLOW // ${feature.index}`}
                        captionOverride={feature.schematicCaption}
                        hideCaption={feature.hideSchematicCaption}
                      />
                    )}
                  </>
                ) : (
                  <WorkflowSchematic
                    schematicId={feature.schematicId}
                    codeOverride={`FLOW // ${feature.index}`}
                    captionOverride={feature.schematicCaption}
                    hideCaption={feature.hideSchematicCaption}
                  />
                )}

                {feature.workflowSteps && feature.workflowSteps.length > 0 && (
                  <div className="mt-5 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)]/65 p-5">
                    {feature.workflowTitle && (
                      <h4 className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)] mb-3.5">
                        {feature.workflowTitle}
                      </h4>
                    )}
                    <ol className="divide-y divide-[rgba(236,234,228,0.08)]">
                      {feature.workflowSteps.map((step, stepIdx) => (
                        <li
                          key={step.title}
                          className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-[2rem_minmax(0,1fr)] gap-3 text-[13.5px] leading-[1.5]"
                        >
                          <span className="lp-font-mono text-[11.5px] text-[var(--acid)] pt-0.5">
                            {String(stepIdx + 1).padStart(2, '0')}
                          </span>
                          <p className="text-[var(--smoke)]">
                            <strong className="text-[var(--bone)] font-semibold">
                              {step.title}
                            </strong>{' '}
                            — {step.description}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {feature.engineeringOutcome && (
                  <div className="mt-5 pl-4 border-l-2 border-[var(--acid)]">
                    <span className="block lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)] mb-1">
                      Engineering Outcome
                    </span>
                    <p className="text-[14.5px] leading-[1.55] text-[var(--bone)]">
                      {feature.engineeringOutcome}
                    </p>
                  </div>
                )}
              </motion.div>
            </article>
          );
        })}
      </div>

      {/* Screenshot Lightbox */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded application screenshot"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[100] bg-[rgba(9,9,10,0.94)] backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1320px] max-h-[92vh] flex flex-col border border-[rgba(236,234,228,0.16)] bg-[var(--panel)] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[rgba(236,234,228,0.1)]">
              <span className="text-[13px] text-[var(--smoke)] truncate">
                {lightboxImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close expanded screenshot"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] text-[var(--bone)] border border-[rgba(236,234,228,0.14)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer shrink-0"
              >
                <span>Close</span>
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto bg-[var(--bg)] p-2 sm:p-4">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="block w-full h-auto max-h-[78vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
