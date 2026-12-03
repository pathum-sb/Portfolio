import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="lp-pad pt-[clamp(80px,9vw,140px)] pb-10"
    >
      <div className="lp-kick mb-5">
        <i aria-hidden="true" />
        <b>06</b>
        <span>Contact</span>
      </div>

      {/* Exact Leandro Puca giant 2-line display closer */}
      <h2
        id="contact-heading"
        className="lp-disp text-[clamp(44px,13.5vw,64px)] sm:text-[clamp(64px,11.6vw,196px)] text-[var(--bone)]"
      >
        <span className="block">Let&apos;s build</span>
        <span className="block sm:whitespace-nowrap">
          something <span className="text-[var(--acid)]">great</span>
        </span>
      </h2>

      {/* 12-column .crow with summary and animated underline email */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-center">
        <div className="lg:col-span-6 text-[16px] leading-[1.6] text-[var(--smoke)] space-y-3">
          <p>
            Currently seeking a <strong className="text-[var(--bone)] font-medium">Software Engineering internship</strong> and
            full-stack engineering opportunities. Based in Colombo, Sri Lanka — available for
            on-site, hybrid, or remote engineering teams.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-[16px]">
            <a
              href="tel:+94759645875"
              className="lp-mail lp-font-mono text-[15px] text-[var(--bone)] hover:text-[var(--acid)] transition-colors"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="me noopener noreferrer"
              className="lp-mail text-[var(--bone)] hover:text-[var(--acid)] transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="me noopener noreferrer"
              className="lp-mail text-[var(--bone)] hover:text-[var(--acid)] transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-4 min-w-0">
          <a
            href={`mailto:${PROFILE.email}`}
            className="lp-mail text-[clamp(18px,5.4vw,24px)] sm:text-[clamp(22px,2.4vw,38px)] text-[var(--bone)] hover:text-[var(--acid)] transition-colors break-all sm:break-normal"
          >
            {PROFILE.email}
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-[13px] font-medium bg-[var(--panel)] border border-[rgba(236,234,228,0.12)] text-[var(--bone)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[var(--acid)]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Email' : 'Copy Email'}</span>
          </button>
        </div>
      </div>

      <footer className="mt-[clamp(64px,8vw,120px)] pt-6 border-t border-[rgba(236,234,228,0.08)] flex flex-col sm:flex-row justify-between gap-3 text-[14px] text-[var(--smoke)]">
        <span>© 2026 {PROFILE.fullName}</span>
        <span>Colombo, Sri Lanka · University of Sri Jayewardenepura</span>
      </footer>
    </section>
  );
}
