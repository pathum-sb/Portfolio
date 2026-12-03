import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolio';
import heroPortrait from '../assets/images/Monochrome Hoodie Portrait Cutout.png';

interface DotParticle {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  dl: number;
  r: number;
  seed: number;
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const section = sectionRef.current;
    if (!cv || !section) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(window.location.search).get('autostart') === '1';

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pts: DotParticle[] = [];
    let mx = -9999;
    let my = -9999;
    let t0 = performance.now();
    let rafId = 0;
    let visible = true;
    let lastW = 0;

    const buildParticles = (settled: boolean) => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      if (W === 0 || H === 0) return;

      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mob = W < 760;
      const gap = mob ? 5 : 8;
      const offscreen = document.createElement('canvas');
      offscreen.width = W;
      offscreen.height = H;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.fillStyle = '#ffffff';
      octx.textBaseline = 'alphabetic';

      const lines = ['PATHUM', 'SANJAYA'];
      let fs = mob ? W * 0.42 : H * 0.44;
      octx.font = `900 ${fs}px "Big Shoulders Display", Impact, sans-serif`;
      const maxWidth = Math.max(...lines.map((l) => octx.measureText(l).width));
      const targetWidth = mob ? (W - 40) * (H < 600 ? 0.84 : 0.94) : Math.min(W * 0.5, 720);
      fs = fs * (targetWidth / Math.max(maxWidth, 1));

      const padX = mob ? 20 : Math.min(48, Math.max(20, W * 0.03334));
      const headerBottom = mob ? 76 : 84;
      const metaTop = metaRef.current ? metaRef.current.offsetTop : H * 0.78;
      const safeBottom = metaTop - (mob ? 28 : 32);
      const availableH = Math.max(120, safeBottom - headerBottom);

      if (!mob && fs * 1.58 > availableH * 0.82) {
        fs = (availableH * 0.82) / 1.58;
      }
      octx.font = `900 ${fs}px "Big Shoulders Display", Impact, sans-serif`;

      const lh = fs * 0.83;
      const top = mob ? Math.max(headerBottom, metaTop - 34 - 2 * lh + fs * 0.08) : headerBottom;

      lines.forEach((line, idx) => {
        octx.fillText(line, padX, top + lh * (idx + 1) - fs * 0.08);
      });

      const imageData = octx.getImageData(0, 0, W, H).data;
      const rawPts: Array<{ x: number; y: number }> = [];
      let minY = H;
      let maxY = 0;
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (imageData[(y * W + x) * 4 + 3] > 128) {
            rawPts.push({ x, y });
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      let shiftY = 0;
      if (!mob && rawPts.length > 0) {
        const currentMidY = (minY + maxY) / 2;
        const targetMidY = (headerBottom + safeBottom) / 2;
        shiftY = Math.round((targetMidY - currentMidY) / gap) * gap;
        if (minY + shiftY < headerBottom + 12) {
          shiftY = Math.ceil((headerBottom + 12 - minY) / gap) * gap;
        }
        if (maxY + shiftY > safeBottom) {
          shiftY = Math.floor((safeBottom - maxY) / gap) * gap;
        }
      }

      pts = rawPts.map(({ x, y }) => {
        const hy = y + shiftY;
        const instant = prefersReduced || settled;
        return {
          hx: x,
          hy,
          x: instant ? x : x + (Math.random() - 0.5) * W * 0.48,
          y: instant ? hy : H + Math.random() * H * 0.35,
          vx: 0,
          vy: 0,
          dl: (x / W) * 0.55 + Math.random() * 0.18,
          r: mob ? 1.55 : 2.15,
          seed: Math.random(),
        };
      });
      lastW = W;
      t0 = settled ? performance.now() - 10000 : performance.now();
    };

    const render = () => {
      ctx.clearRect(0, 0, W, H);
      const elapsed = (performance.now() - t0) / 1000;
      const R = W < 760 ? 60 : 130;

      let moving = false;

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!prefersReduced) {
          const active = elapsed > p.dl + 0.15;
          let ax = active ? (p.hx - p.x) * 0.08 : 0;
          let ay = active ? (p.hy - p.y) * 0.08 : 0;

          const dx = p.x - mx;
          const dy = p.y - my;
          const dd = dx * dx + dy * dy;
          if (dd < R * R && dd > 0.01) {
            const d = Math.sqrt(dd);
            const force = (1 - d / R) * 7.2;
            ax += (dx / d) * force;
            ay += (dy / d) * force;
          }

          p.vx = (p.vx + ax) * 0.81;
          p.vy = (p.vy + ay) * 0.81;
          p.x += p.vx;
          p.y += p.vy;

          if (Math.abs(p.vx) > 0.04 || Math.abs(p.vy) > 0.04 || elapsed < 2.2) {
            moving = true;
          }
        }

        const off = Math.hypot(p.x - p.hx, p.y - p.hy);
        ctx.fillStyle = off > 6 ? '#D4FF3F' : '#ECEAE4';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced && visible && (moving || mx > -500)) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && !prefersReduced && visible) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = cv.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      startLoop();
    };

    const onPointerLeave = () => {
      mx = -9999;
      my = -9999;
    };

    const onResize = () => {
      if (Math.abs(cv.clientWidth - lastW) > 12) {
        buildParticles(true);
        render();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          render();
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let cancelled = false;
    const init = () => {
      if (cancelled) return;
      buildParticles(prefersReduced);
      render();
      startLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', onResize);

    return () => {
      cancelled = true;
      observer.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[100svh] min-h-[640px] max-h-[1040px] overflow-x-clip bg-[var(--bg)] lp-grid-overlay"
    >
      {/* Full editorial monochrome portrait seamlessly blended on the right side (zero black box) */}
      <div
        className="pointer-events-none absolute z-0 right-0 md:right-[clamp(16px,3vw,56px)] top-[60px] md:top-[84px] h-[46%] md:h-[calc(100%-84px)] w-full md:w-[50%] flex items-end justify-center md:justify-end overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 52% at 60% 38%, rgba(212, 255, 63, 0.05) 0%, rgba(236, 234, 228, 0.04) 36%, rgba(9, 9, 10, 0) 72%)',
          }}
        />
        <img
          src={heroPortrait}
          alt="Pathum Sanjaya Bandara — Full-Stack Developer and Software Engineering Intern based in Colombo, Sri Lanka"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="relative h-full w-auto max-w-full object-contain object-bottom select-none"
          style={{
            mixBlendMode: 'lighten',
            filter: 'contrast(1.08) brightness(1.02)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, #000 16%, #000 94%, transparent 100%), linear-gradient(to top, transparent 0%, #000 14%, #000 97%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
            maskImage:
              'linear-gradient(to right, transparent 0%, #000 16%, #000 94%, transparent 100%), linear-gradient(to top, transparent 0%, #000 14%, #000 97%, transparent 100%)',
            maskComposite: 'intersect',
          }}
        />
      </div>

      {/* Measured lower scrim so bottom hero-meta typography stays razor-sharp over the lower portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] z-[1]"
        style={{
          background:
            'linear-gradient(to top, rgba(9, 9, 10, 0.94) 0%, rgba(9, 9, 10, 0.62) 48%, rgba(9, 9, 10, 0) 100%)',
        }}
      />

      {/* Signature interactive cursor-reactive dot-matrix typography canvas */}
      <canvas
        ref={canvasRef}
        data-testid="hero-dots-canvas"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block z-[2]"
      />

      <h1 className="sr-only">
        {PROFILE.fullName} — {PROFILE.role}
      </h1>

      {/* Exact 4-column hero-meta grid anchored to bottom */}
      <div
        ref={metaRef}
        className="absolute left-[var(--pad)] right-[var(--pad)] bottom-[clamp(20px,4vw,48px)] z-[3] grid grid-cols-1 md:grid-cols-[1.25fr_1fr_1fr_auto] gap-3 md:gap-6 items-end text-[14px] md:text-[16px]"
      >
        <div className="lp-font-d font-extrabold text-[clamp(28px,2.7vw,42px)] uppercase leading-[0.94] tracking-[0.005em] text-[var(--bone)]">
          An engineer who{' '}
          <em className="not-italic text-[var(--acid)]">ships</em>
          <br />
          what he architects
        </div>

        <p className="text-[var(--smoke)] max-w-[32ch] leading-[1.5]">
          Full-Stack Developer &amp; Software Engineering Intern candidate. Based in Colombo, Sri Lanka.
        </p>

        <p className="text-[var(--smoke)] max-w-[30ch] leading-[1.5]">
          56th ranked globally among 19,000+ in IEEEXtreme 19.0.
        </p>

        <a
          href="#about"
          className="hidden md:flex items-center gap-2.5 text-[var(--smoke)] hover:text-[var(--bone)] transition-colors text-[15px] whitespace-nowrap"
        >
          <i className="lp-scroll-line" aria-hidden="true" />
          <span>Scroll</span>
        </a>
      </div>
    </section>
  );
}
