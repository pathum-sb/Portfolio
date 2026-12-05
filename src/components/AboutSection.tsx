import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface StatementWord {
  text: string;
  accent?: boolean;
}

const STATEMENT_WORDS: StatementWord[] = [
  { text: 'My' },
  { text: 'work' },
  { text: 'sits' },
  { text: 'at' },
  { text: 'the' },
  { text: 'intersection' },
  { text: 'of' },
  { text: 'production', accent: true },
  { text: 'full-stack', accent: true },
  { text: 'systems,', accent: true },
  { text: 'grounded' },
  { text: 'AI' },
  { text: 'pipelines,' },
  { text: 'and' },
  { text: 'real-time' },
  { text: 'IoT' },
  { text: 'hardware.' },
  { text: 'Turning' },
  { text: 'genuinely' },
  { text: 'complex' },
  { text: 'workflows' },
  { text: 'into' },
  { text: 'fast,', accent: true },
  { text: 'auditable', accent: true },
  { text: 'software', accent: true },
  { text: 'is' },
  { text: 'the' },
  { text: 'throughline.' },
];

const HERO_STATS = [
  { main: '56', sup: 'th', label: 'Global rank among 19,000+ in IEEEXtreme 19.0' },
  { main: '3.78', sup: '', label: 'Honours GPA · University of Sri Jayewardenepura' },
  { main: '1', sup: 'st', label: 'Place · Convex Tech Stream, Cursor Buildathon 2026' },
  { main: '7', sup: '+', label: 'Daily retail staff using deployed ERP & POS' },
];

export function AboutSection() {
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const [litCount, setLitCount] = useState<number>(STATEMENT_WORDS.length);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setLitCount(STATEMENT_WORDS.length);
      return;
    }

    let rafId = 0;

    const updateLitWords = () => {
      rafId = 0;
      const el = statementRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(start - end, 1)));
      const nextCount = Math.max(4, Math.round(progress * STATEMENT_WORDS.length));
      setLitCount(nextCount);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateLitWords);
      }
    };

    updateLitWords();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="lp-pad pt-[clamp(76px,7.5vw,108px)] pb-[clamp(72px,8vw,120px)] border-t border-[rgba(236,234,228,0.08)]"
    >
      <div className="max-w-[960px]">
        <h2 id="about-heading" className="lp-kick mb-10">
          <i aria-hidden="true" />
          <b>01</b>
          <span>About</span>
        </h2>

        {/* Scroll-illuminated word-by-word editorial statement matching Leandro Puca's #say */}
        <p
          ref={statementRef}
          className="text-[clamp(24px,6.4vw,32px)] sm:text-[clamp(30px,3.8vw,56px)] leading-[1.15] sm:leading-[1.1] tracking-[-0.02em] font-normal max-w-[880px]"
        >
          {STATEMENT_WORDS.map((word, index) => {
            const isLit = index < litCount;
            const colorClass = !isLit
              ? 'text-[#5C5C62]'
              : word.accent
                ? 'text-[var(--acid)]'
                : 'text-[var(--bone)]';
            return (
              <span
                key={`${word.text}-${index}`}
                className={`transition-colors duration-200 ${colorClass}`}
              >
                {word.text}{' '}
              </span>
            );
          })}
        </p>

        <p className="mt-8 text-[16px] leading-[1.6] text-[var(--smoke)] max-w-[66ch]">
          {PROFILE.aboutSummary}
        </p>
      </div>

      {/* 4-Column Giant Display Metrics matching Leandro Puca's .ab-stats */}
      <div
        id="achievements"
        data-testid="about-stats-grid"
        className="scroll-mt-[26vh] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-[clamp(64px,8vw,120px)] pt-12 border-t border-[rgba(236,234,228,0.08)]"
      >
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col min-w-0">
            <span className="lp-font-d font-black text-[clamp(44px,12vw,56px)] sm:text-[clamp(56px,7.2vw,116px)] leading-[0.82] whitespace-nowrap text-[var(--bone)] tabular-nums">
              {stat.main}
              {stat.sup && (
                <sup className="text-[0.42em] align-top text-[var(--acid)] ml-1 font-extrabold">
                  {stat.sup}
                </sup>
              )}
            </span>
            <span className="mt-4 text-[15px] leading-[1.4] text-[var(--smoke)] max-w-[20ch]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
