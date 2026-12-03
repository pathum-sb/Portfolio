import { useEffect, useRef, useState } from 'react';

const STRIP_PHRASES = [
  'Technology is the tool.',
  'Architecture is the blueprint.',
  'Solving real-world problems is the purpose.',
];

export function ReferencesSection() {
  const [scrollDist, setScrollDist] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const pinOuterRef = useRef<HTMLDivElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const isPinnedActive = !prefersReduced && scrollDist > 0;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    setPrefersReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const stage = pinStageRef.current;
    const track = trackRef.current;
    if (!stage || !track || prefersReduced) {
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
  }, [prefersReduced]);

  useEffect(() => {
    const outer = pinOuterRef.current;
    const track = trackRef.current;
    if (!outer || !track) return;

    if (!isPinnedActive) {
      track.style.transform = '';
      return;
    }

    let currentX = 0;
    let rafId = 0;

    const getTargetX = () => {
      const rect = outer.getBoundingClientRect();
      return Math.max(0, Math.min(scrollDist, -rect.top));
    };

    const tick = () => {
      const targetX = getTargetX();
      const diff = targetX - currentX;
      if (Math.abs(diff) < 0.25) {
        currentX = targetX;
        track.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;
        rafId = 0;
        return;
      }
      currentX += diff * 0.12;
      track.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    currentX = getTargetX();
    track.style.transform = `translate3d(${-currentX.toFixed(2)}px, 0, 0)`;

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      track.style.transform = '';
    };
  }, [isPinnedActive, scrollDist]);

  return (
    <div
      ref={pinOuterRef}
      role="region"
      aria-label="Engineering philosophy strip"
      className="mt-[clamp(64px,8vw,120px)]"
      style={isPinnedActive ? { height: `calc(100svh + ${scrollDist}px)` } : undefined}
    >
      <div
        ref={pinStageRef}
        className={
          isPinnedActive
            ? 'sticky top-0 h-[100svh] flex items-center overflow-hidden whitespace-nowrap'
            : 'overflow-x-auto whitespace-nowrap py-6'
        }
      >
        <div className="w-full py-6 border-y border-[rgba(236,234,228,0.08)]">
          <div ref={trackRef} className="lp-marquee-track lp-pad w-max">
            {STRIP_PHRASES.map((phrase) => (
              <span key={phrase}>{phrase}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
