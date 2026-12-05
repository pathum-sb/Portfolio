import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROJECTS, type ProjectCaseStudy, type ProjectCategory } from '../data/portfolio';
import { filterProjectsByCategory, getCategoryCounts } from '../utils/portfolioLogic';

interface WorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'production', label: 'Production Systems' },
  { id: 'ai', label: 'AI & LLMs' },
  { id: 'iot', label: 'IoT & Embedded' },
];

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [scrollDist, setScrollDist] = useState(0);

  const prefersReduced = useReducedMotion();
  const pinOuterRef = useRef<HTMLDivElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => getCategoryCounts(PROJECTS), []);
  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, category),
    [category]
  );

  const enablePin = isDesktop && !prefersReduced;
  const isPinnedActive = enablePin && scrollDist > 0;

  // Track desktop media query
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Dynamically measure horizontal travel distance when projects or viewport resize
  useEffect(() => {
    const stage = pinStageRef.current;
    const track = trackRef.current;
    if (!stage || !track || !enablePin) {
      setScrollDist(0);
      return;
    }

    const measure = () => {
      const dist = Math.max(0, Math.round(track.scrollWidth - stage.clientWidth));
      setScrollDist(dist);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [enablePin, filteredProjects.length]);

  // Reset position when switching filter tabs
  useEffect(() => {
    setActiveIndex(0);
    if (isPinnedActive && pinOuterRef.current) {
      const rect = pinOuterRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        const pinTop = window.scrollY + rect.top;
        window.scrollTo({ top: pinTop, behavior: 'smooth' });
      }
    } else if (pinStageRef.current) {
      pinStageRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [category, isPinnedActive]);

  // Desktop pinned vertical-scroll -> damped horizontal scrub + card index parallax
  useEffect(() => {
    const outer = pinOuterRef.current;
    const stage = pinStageRef.current;
    const track = trackRef.current;
    if (!outer || !stage || !track) return;

    if (!isPinnedActive) {
      track.style.transform = '';
      track.style.removeProperty('--idx-x');
      return;
    }

    let currentX = 0;
    let rafId = 0;
    let lastIdx = -1;

    const getTargetX = () => {
      const rect = outer.getBoundingClientRect();
      return Math.max(0, Math.min(scrollDist, -rect.top));
    };

    const applyX = (x: number) => {
      track.style.transform = `translate3d(${-x.toFixed(2)}px, 0, 0)`;
      const progress = scrollDist > 0 ? x / scrollDist : 0;
      track.style.setProperty('--idx-x', `${(-12 + progress * 24).toFixed(2)}%`);
      const nextIdx = Math.min(
        filteredProjects.length - 1,
        Math.max(0, Math.floor(progress * filteredProjects.length))
      );
      if (nextIdx !== lastIdx) {
        lastIdx = nextIdx;
        setActiveIndex(nextIdx);
      }
    };

    const tick = () => {
      const targetX = getTargetX();
      const diff = targetX - currentX;
      if (Math.abs(diff) < 0.25) {
        currentX = targetX;
        applyX(currentX);
        rafId = 0;
        return;
      }
      currentX += diff * 0.12;
      applyX(currentX);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Keyboard accessibility: keep focused card visible inside pinned track
    const onFocusIn = (e: FocusEvent) => {
      const card = (e.target as HTMLElement | null)?.closest('.lp-card') as HTMLElement | null;
      if (!card) return;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const targetOffset = Math.max(0, Math.min(scrollDist, card.offsetLeft - pad));
      const pinTop = window.scrollY + outer.getBoundingClientRect().top;
      window.scrollTo({ top: pinTop + targetOffset, behavior: 'auto' });
    };

    const preventNativeHorizontalScroll = () => {
      if (stage.scrollLeft !== 0) {
        stage.scrollLeft = 0;
      }
    };

    // Initial sync
    currentX = getTargetX();
    applyX(currentX);

    window.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('focusin', onFocusIn);
    stage.addEventListener('scroll', preventNativeHorizontalScroll);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      track.removeEventListener('focusin', onFocusIn);
      stage.removeEventListener('scroll', preventNativeHorizontalScroll);
      track.style.transform = '';
      track.style.removeProperty('--idx-x');
    };
  }, [isPinnedActive, scrollDist, filteredProjects.length]);

  // Fallback native horizontal scroll listener (when reduced motion is enabled)
  useEffect(() => {
    const el = pinStageRef.current;
    if (!el || isPinnedActive) return;

    const onScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setActiveIndex(0);
        return;
      }
      const ratio = el.scrollLeft / maxScroll;
      const next = Math.min(
        filteredProjects.length - 1,
        Math.max(0, Math.round(ratio * (filteredProjects.length - 1)))
      );
      setActiveIndex(next);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [isPinnedActive, filteredProjects.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const cardWidth = Math.min(490, Math.max(340, window.innerWidth * 0.34)) + 20;

    if (isPinnedActive && pinOuterRef.current) {
      const rect = pinOuterRef.current.getBoundingClientRect();
      const pinTop = window.scrollY + rect.top;
      const currentOffset = Math.max(0, Math.min(scrollDist, -rect.top));
      const nextOffset = Math.max(0, Math.min(scrollDist, currentOffset + direction * cardWidth));
      window.scrollTo({ top: pinTop + nextOffset, behavior: 'smooth' });
      return;
    }

    const el = pinStageRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="pt-[clamp(80px,9vw,140px)] pb-[clamp(64px,7vw,112px)] border-t border-[rgba(236,234,228,0.08)]"
    >
      <div className="lp-pad flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: REVEAL_EASE }}
            className="lp-kick mb-4"
          >
            <i aria-hidden="true" />
            <b>02</b>
            <span>Selected work</span>
          </motion.div>
          <motion.h2
            id="work-heading"
            initial={prefersReduced ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, delay: 0.08, ease: REVEAL_EASE }}
            className="lp-disp text-[clamp(44px,12.5vw,56px)] sm:text-[clamp(56px,8.2vw,132px)] text-[var(--bone)]"
          >
            <span className="block sm:whitespace-nowrap">Systems that</span>
            <span className="block sm:whitespace-nowrap">shipped live</span>
          </motion.h2>
        </div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.2, delay: 0.16, ease: REVEAL_EASE }}
          className="flex flex-col items-start lg:items-end gap-4 shrink-0"
        >
          <div
            className="lp-font-d font-extrabold text-[28px] text-[var(--smoke)] tabular-nums"
            aria-live="polite"
          >
            <b className="text-[var(--acid)] font-extrabold">
              {String(Math.min(filteredProjects.length, activeIndex + 1)).padStart(2, '0')}
            </b>{' '}
            / {String(filteredProjects.length).padStart(2, '0')}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[var(--panel)] border border-[rgba(236,234,228,0.08)]"
            >
              {FILTER_TABS.map((tab) => {
                const selected = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCategory(tab.id)}
                    className={`px-2.5 sm:px-3 py-1.5 sm:py-2 text-[12px] sm:text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                      selected
                        ? 'bg-[var(--acid)] text-[var(--bg)]'
                        : 'text-[var(--smoke)] hover:text-[var(--bone)]'
                    }`}
                  >
                    {tab.label} ({counts[tab.id]})
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Scroll projects left"
                onClick={() => scrollByCard(-1)}
                className="w-10 h-10 inline-flex items-center justify-center bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] text-[var(--bone)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll projects right"
                onClick={() => scrollByCard(1)}
                className="w-10 h-10 inline-flex items-center justify-center bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] text-[var(--bone)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pinned vertical-to-horizontal editorial track on desktop (matching Leandro Puca's .pin + .track), vertical stack on mobile */}
      <div
        id="projects"
        ref={pinOuterRef}
        style={isPinnedActive ? { height: `calc(100svh + ${scrollDist}px)` } : undefined}
      >
        <div
          ref={pinStageRef}
          data-testid="work-track"
          className={
            isPinnedActive
              ? 'sticky top-0 h-[100svh] flex items-center overflow-hidden'
              : 'md:overflow-x-auto md:pb-4 [scrollbar-width:thin] [scrollbar-color:#3A3A3F_transparent]'
          }
        >
          <div
            ref={trackRef}
            className={`lp-pad flex flex-col md:flex-row gap-5 md:w-max ${
              isPinnedActive ? 'will-change-transform' : ''
            }`}
          >
            {filteredProjects.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                data-cursor-label="Read"
                onClick={() => onSelectProject(project)}
                aria-label={`Open case study for ${project.title}`}
                className="lp-card w-full md:w-[clamp(340px,34vw,490px)] md:h-[min(74svh,640px)] md:min-h-[460px] shrink-0 group"
              >
                <div className="lp-card-top w-full">
                  <span>{project.role}</span>
                  <span className="lp-font-mono shrink-0">
                    {String(idx + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                  </span>
                </div>

                <span className="lp-card-idx my-2 block" aria-hidden="true">
                  {project.index}
                </span>

                <div className="w-full min-w-0">
                  <h3 className="lp-disp text-[clamp(34px,10vw,44px)] md:text-[clamp(44px,4.4vw,72px)] mb-3 break-words">
                    {project.title}
                  </h3>
                  <p className="text-[16px] md:text-[19px] leading-[1.28] mb-3 font-medium break-words">
                    {project.subtitle}
                  </p>
                  <p className="lp-card-ds break-words">{project.summary}</p>
                  <p className="lp-card-meta break-words">
                    {project.impactMetric} · {project.technologies.slice(0, 4).join(' · ')}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
