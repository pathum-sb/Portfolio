import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectCaseStudy } from '../data/portfolio';

interface StackSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FEATURED_STACK = [
  'JavaScript',
  'TypeScript',
  'Python',
  'C++ (Arduino)',
  'C# (.NET)',
  'SQL',
  'React',
  'Next.js',
  'HTML5 & CSS3',
  'Tailwind CSS',
  'Node.js',
  'Express.js',
  'Supabase',
  'Socket.IO',
  'PostgreSQL',
  'MongoDB',
  'RAG pipelines',
  'LLM integration',
  'Git & GitHub',
  'Linux',
  'Figma',
  'AWS',
];

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

export function StackSection(_props: StackSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="lp-pad pt-[clamp(76px,7.5vw,108px)] pb-[clamp(112px,13vw,200px)] border-t border-[rgba(236,234,228,0.08)]"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, ease: REVEAL_EASE }}
        className="lp-kick mb-7"
      >
        <i aria-hidden="true" />
        <b>03</b>
        <span id="stack-heading">Core technical stack &amp; capabilities</span>
      </motion.div>

      {/* Oversized slash-delimited type list matching Leandro Puca's .plist */}
      <motion.p
        initial={prefersReduced ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1.2, delay: 0.08, ease: REVEAL_EASE }}
        className="lp-plist"
        aria-label="Core technology index"
      >
        {FEATURED_STACK.map((label, idx) => (
          <Fragment key={label}>
            <span className="lp-plist-item" tabIndex={0}>
              {label}
            </span>
            {idx < FEATURED_STACK.length - 1 && (
              <span className="lp-sep" aria-hidden="true">
                /
              </span>
            )}
          </Fragment>
        ))}
      </motion.p>
    </section>
  );
}
