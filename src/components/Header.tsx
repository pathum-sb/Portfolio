import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { href: '#work', label: 'Work', index: '01' },
  { href: '#about', label: 'About', index: '02' },
  { href: '#stack', label: 'Stack', index: '03' },
  { href: '#process', label: 'Process', index: '04' },
  { href: '#experience', label: 'Experience', index: '05' },
  { href: '#contact', label: 'Contact', index: '06' },
];

export function Header() {
  const [navState, setNavState] = useState<'top' | 'hide' | 'band'>('top');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const dy = y - lastY;

      if (menuOpen) {
        setNavState('top');
        lastY = y;
        return;
      }

      if (y < 80) {
        setNavState('top');
      } else if (dy > 6) {
        setNavState('hide');
      } else if (dy < -6) {
        setNavState('band');
      }

      if (Math.abs(dy) > 6 || y < 80) {
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const navClass =
    navState === 'hide'
      ? 'lp-nav nb-hide'
      : navState === 'band'
        ? 'lp-nav nb-band'
        : 'lp-nav';

  return (
    <>
      <a
        href="#content"
        className="fixed left-[var(--pad)] top-2.5 z-[80] bg-[var(--acid)] px-4 py-2.5 text-[15px] font-medium text-[var(--bg)] -translate-y-[180%] focus:translate-y-0 transition-transform duration-300"
      >
        Skip to content
      </a>

      <header className={navClass}>
        <a
          href="#top"
          aria-label="Pathum Sanjaya Bandara — Home"
          className="lp-font-d font-extrabold text-[22px] leading-[34px] uppercase tracking-[0.03em] text-[var(--bone)] whitespace-nowrap shrink-0 hover:text-[var(--acid)] transition-colors"
        >
          {PROFILE.shortName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center justify-end gap-8 text-[15px] ml-auto"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-t={item.label}
              aria-label={item.label}
              className="lp-nav-link text-[var(--bone)]"
            >
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center gap-2.5 lp-font-d font-extrabold text-[20px] uppercase tracking-[0.05em] leading-none py-2 pl-3 text-[var(--bone)] cursor-pointer ml-auto"
        >
          <span
            aria-hidden="true"
            className={`w-[9px] h-[9px] bg-[var(--acid)] inline-block transition-transform duration-500 ${
              menuOpen ? 'rotate-[225deg]' : ''
            }`}
          />
          <span className="h-[1em] overflow-hidden block">
            <span
              className={`block leading-none transition-transform duration-500 ${
                menuOpen ? '-translate-y-full' : ''
              }`}
            >
              <span className="block h-[1em]">Menu</span>
              <span className="block h-[1em]">Close</span>
            </span>
          </span>
        </button>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-30 bg-[var(--bg)] flex flex-col px-[var(--pad)] pt-24 pb-8 overflow-y-auto md:hidden"
        >
          <div className="flex justify-between items-center text-[14px] text-[var(--smoke)] pb-4">
            <span className="inline-flex items-center gap-3">
              <i className="w-2 h-2 bg-[var(--acid)] inline-block" aria-hidden="true" />
              Index
            </span>
            <span>{PROFILE.shortName}</span>
          </div>

          <nav aria-label="Mobile sections">
            <ol className="border-t border-[#222226]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="border-b border-[#222226]">
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="grid grid-cols-[36px_1fr_auto] items-center py-3 text-[var(--bone)] hover:text-[var(--acid)] transition-colors"
                  >
                    <span className="text-[13px] text-[var(--acid)] lp-font-mono">{item.index}</span>
                    <span className="lp-disp text-[clamp(44px,12vw,60px)]">{item.label}</span>
                    <span aria-hidden="true" className="text-[22px] text-[var(--acid)]">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-auto pt-8 flex flex-col gap-4 text-[14px] text-[var(--smoke)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-[20px] text-[var(--bone)] border-b-2 border-[var(--acid)] pb-1 self-start"
            >
              {PROFILE.email}
            </a>
            <div className="flex flex-wrap gap-5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-[var(--acid)] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="hover:text-[var(--acid)] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
