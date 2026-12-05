import { PROFILE } from '../data/portfolio';

export function SiteFooter({ className = '' }: { className?: string }) {
  return (
    <footer
      className={`pt-6 border-t border-[rgba(236,234,228,0.08)] flex flex-col sm:flex-row justify-between gap-3 text-[14px] text-[var(--smoke)] ${className}`}
    >
      <span>© 2026 {PROFILE.fullName}</span>
      <span>Colombo, Sri Lanka · University of Sri Jayewardenepura</span>
    </footer>
  );
}
