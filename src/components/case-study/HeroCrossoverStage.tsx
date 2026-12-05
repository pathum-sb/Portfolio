import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import type { CaseStudyImage } from '../../data/caseStudies';

interface HeroCrossoverStageProps {
  screenshots: CaseStudyImage[];
  onSelectImage: (image: CaseStudyImage) => void;
  children: React.ReactNode;
}

export function HeroCrossoverStage({
  screenshots,
  onSelectImage,
  children,
}: HeroCrossoverStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 68px', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.35,
  });

  // Pure vh units so Motion interpolates reliably: start strictly below viewport (105vh+)
  // so scroll=0 shows ONLY the hero, then drag smoothly upward overlaying the hero and exit past top.
  const centerY = useTransform(smooth, [0, 0.68], ['105vh', '-110vh']);
  const leftY = useTransform(smooth, [0.06, 0.76], ['115vh', '-110vh']);
  const rightY = useTransform(smooth, [0.12, 0.84], ['122vh', '-110vh']);

  // Keep the hero pinned and fully visible during the screenshot pass, then fade it out
  // right after the last screenshot clears so the Overview section enters cleanly.
  const heroOpacity = useTransform(smooth, [0, 0.8, 0.96], [1, 1, 0]);

  const centerShot = screenshots[0];
  const leftShot = screenshots[1];
  const rightShot = screenshots[2];

  if (prefersReduced) {
    return (
      <div className="lp-pad pt-[clamp(48px,6vw,96px)] pb-[clamp(56px,7vw,104px)]">
        {children}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
          {screenshots.map((shot) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelectImage(shot)}
              data-cursor-label="View"
              aria-label={`Open full-screen preview: ${shot.alt}`}
              className="block w-full bg-[var(--panel)] border border-[rgba(236,234,228,0.14)] hover:border-[var(--acid)]/60 transition-colors overflow-hidden cursor-zoom-in cs-frame"
            >
              <img src={shot.src} alt={shot.alt} className="block w-full h-auto" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={stageRef} className="relative md:h-[245svh] w-full">
      {/* Sticky viewport stage on desktop (aligned with 68px header so hero never shifts at scroll=0), natural flow on mobile */}
      <div className="md:sticky md:top-[68px] md:h-[calc(100svh-68px)] md:overflow-clip flex flex-col md:justify-center">
        {/* Pinned hero typography & metadata */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="lp-pad w-full max-w-[1280px] mx-auto pt-8 md:pt-0 md:pb-[4vh] relative z-10"
        >
          {children}
        </motion.div>

        {/* Desktop floating crossover screenshots dragging up from the bottom */}
        <div className="hidden md:block absolute inset-0 z-20 pointer-events-none overflow-clip">
          {centerShot && (
            <motion.button
              type="button"
              style={{ y: centerY }}
              onClick={() => onSelectImage(centerShot)}
              data-cursor-label="View"
              aria-label={`Open full-screen preview: ${centerShot.alt}`}
              className="pointer-events-auto group absolute top-0 left-1/2 -translate-x-1/2 w-[clamp(22rem,36vw,40rem)] bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] hover:border-[var(--acid)]/70 shadow-[0_2rem_5rem_rgba(0,0,0,0.78),0_0.5rem_1.5rem_rgba(0,0,0,0.45)] overflow-hidden cursor-zoom-in will-change-transform z-20 transition-colors duration-300"
            >
              <img
                src={centerShot.src}
                alt={centerShot.alt}
                fetchPriority="high"
                decoding="async"
                className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </motion.button>
          )}

          {leftShot && (
            <motion.button
              type="button"
              style={{ y: leftY }}
              onClick={() => onSelectImage(leftShot)}
              data-cursor-label="View"
              aria-label={`Open full-screen preview: ${leftShot.alt}`}
              className="pointer-events-auto group absolute top-0 left-[clamp(1.25rem,3.5vw,4rem)] w-[clamp(15rem,25vw,27rem)] bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] hover:border-[var(--acid)]/70 shadow-[0_2rem_5rem_rgba(0,0,0,0.78),0_0.5rem_1.5rem_rgba(0,0,0,0.45)] overflow-hidden cursor-zoom-in will-change-transform z-10 transition-colors duration-300"
            >
              <img
                src={leftShot.src}
                alt={leftShot.alt}
                decoding="async"
                className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </motion.button>
          )}

          {rightShot && (
            <motion.button
              type="button"
              style={{ y: rightY }}
              onClick={() => onSelectImage(rightShot)}
              data-cursor-label="View"
              aria-label={`Open full-screen preview: ${rightShot.alt}`}
              className="pointer-events-auto group absolute top-0 right-[clamp(1.25rem,3.5vw,4rem)] w-[clamp(16rem,27vw,30rem)] bg-[var(--panel)] border border-[rgba(236,234,228,0.18)] hover:border-[var(--acid)]/70 shadow-[0_2rem_5rem_rgba(0,0,0,0.78),0_0.5rem_1.5rem_rgba(0,0,0,0.45)] overflow-hidden cursor-zoom-in will-change-transform z-30 transition-colors duration-300"
            >
              <img
                src={rightShot.src}
                alt={rightShot.alt}
                decoding="async"
                className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </motion.button>
          )}
        </div>

        {/* Mobile stacked screenshots rising cleanly from the bottom */}
        <div className="md:hidden lp-pad pb-12 space-y-5">
          {screenshots.map((shot, idx) => (
            <motion.button
              key={shot.src}
              type="button"
              initial={{ opacity: 0, y: 64 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onSelectImage(shot)}
              aria-label={`Open full-screen preview: ${shot.alt}`}
              className="block w-full bg-[var(--panel)] border border-[rgba(236,234,228,0.16)] overflow-hidden cursor-zoom-in cs-frame"
            >
              <img src={shot.src} alt={shot.alt} className="block w-full h-auto" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
