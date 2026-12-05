import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

interface CaseStudyHeaderProps {
  projectIndex: string;
  projectTitle: string;
  sectionOrder?: 'solution-first' | 'architecture-first';
  hasImpact?: boolean;
  hasContributions?: boolean;
  hasFinalThoughts?: boolean;
  onBackToProjects: () => void;
}

const ARCHITECTURE_FIRST_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#impact', label: 'Impact' },
  { href: '#solution', label: 'Solution' },
  { href: '#stack', label: 'Stack' },
  { href: '#final-thoughts', label: 'Conclusion' },
];

const SOLUTION_FIRST_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#challenge-outcome', label: 'Challenge' },
  { href: '#solution', label: 'Deliverables' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#impact', label: 'Impact' },
  { href: '#stack', label: 'Stack' },
  { href: '#final-thoughts', label: 'Conclusion' },
];

export function CaseStudyHeader({
  projectIndex,
  projectTitle,
  sectionOrder = 'architecture-first',
  hasImpact = true,
  hasContributions = false,
  hasFinalThoughts = true,
  onBackToProjects,
}: CaseStudyHeaderProps) {
  const sectionLinks = useMemo(() => {
    const baseLinks =
      sectionOrder === 'solution-first' ? SOLUTION_FIRST_LINKS : ARCHITECTURE_FIRST_LINKS;
    return baseLinks
      .map((item) =>
        hasContributions && item.href === '#impact'
          ? { href: '#contribution', label: 'Contribution' }
          : item
      )
      .filter((item) => {
        if (!hasImpact && !hasContributions && item.href === '#impact') return false;
        if (!hasFinalThoughts && item.href === '#final-thoughts') return false;
        return true;
      });
  }, [sectionOrder, hasImpact, hasContributions, hasFinalThoughts]);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
      } else {
        setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
      }

      // Scroll-spy: highlight the section currently in view
      const atBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40;
      if (atBottom && sectionLinks.length > 0) {
        setActiveSection(sectionLinks[sectionLinks.length - 1].href);
      } else {
        const anchorY = window.innerHeight * 0.35;
        let current = '';
        for (const item of sectionLinks) {
          const el = document.querySelector(item.href);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= anchorY) {
              current = item.href;
            }
          }
        }
        setActiveSection(current);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionLinks]);

  return (
    <>
      <a
        href="#case-study-content"
        className="fixed left-[var(--pad)] top-2.5 z-[80] bg-[var(--acid)] px-4 py-2.5 text-[14px] font-medium text-[var(--bg)] -translate-y-[180%] focus:translate-y-0 transition-transform duration-300"
      >
        Skip to case study
      </a>

      <header className="fixed top-0 left-0 right-0 z-40 bg-[rgba(9,9,10,0.94)] backdrop-blur-md border-b border-[rgba(236,234,228,0.08)]">
        <div className="lp-pad h-[66px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                onBackToProjects();
              }}
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-[var(--bone)] hover:text-[var(--acid)] transition-colors shrink-0"
            >
              <ArrowLeft
                className="w-4 h-4 text-[var(--acid)] transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Back to Projects</span>
            </a>

            <span
              className="hidden sm:inline-block h-4 w-px bg-[rgba(236,234,228,0.14)] shrink-0"
              aria-hidden="true"
            />

            <span className="hidden sm:inline-flex items-center gap-2 text-[13px] text-[var(--smoke)] truncate">
              <span className="lp-font-mono text-[var(--acid)]">{projectIndex}</span>
              <span className="truncate">{projectTitle}</span>
            </span>
          </div>

          <nav
            aria-label="Case study sections"
            className="hidden lg:flex items-center gap-7 text-[14px]"
          >
            {sectionLinks.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  data-t={item.label}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  className={`lp-nav-link ${
                    isActive
                      ? 'text-[var(--acid)]'
                      : 'text-[var(--smoke)] hover:text-[var(--bone)]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <span className="lg:hidden lp-font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--smoke)] shrink-0">
            Case Study {projectIndex}
          </span>
        </div>

        {/* Reading progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full w-full bg-[var(--acid)] origin-left will-change-transform"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </header>
    </>
  );
}
