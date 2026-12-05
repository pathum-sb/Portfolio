import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Code2,
  Database,
  FileCheck2,
  FileText,
  Info,
  Layers,
  LayoutGrid,
  Leaf,
  Search,
  Sparkles,
  User,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

interface RagStage {
  step: string;
  label: string;
  icon: ReactNode;
  highlighted?: boolean;
}

const OFFLINE_INGESTION_STAGES: RagStage[] = [
  {
    step: '01',
    label: 'CRI documents',
    icon: <FileText className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '02',
    label: 'Prepare & chunk',
    icon: <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '03',
    label: 'Gemini embeddings',
    icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '04',
    label: 'PostgreSQL + pgvector',
    icon: <Database className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '05',
    label: 'Knowledge base ready',
    icon: <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />,
    highlighted: true,
  },
];

const RUNTIME_QUERY_STAGES: RagStage[] = [
  {
    step: '01',
    label: 'Farmer asks question',
    icon: <User className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '02',
    label: 'Query embedding',
    icon: <Code2 className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '03',
    label: 'Vector search',
    icon: <Search className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '04',
    label: 'Relevant CRI chunks · Groq',
    icon: <Layers className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    step: '05',
    label: 'Grounded answer + source',
    icon: <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />,
    highlighted: true,
  },
];

function BranchDownConnector() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <div className="hidden min-[420px]:block w-full h-7">
        <svg viewBox="0 0 200 28" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M100 0 V13 H49 V26 M100 13 H151 V26"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <polygon points="49,28 45.5,22 52.5,22" fill="var(--acid)" fillOpacity="0.85" />
          <polygon points="151,28 147.5,22 154.5,22" fill="var(--acid)" fillOpacity="0.85" />
        </svg>
      </div>
      <div className="min-[420px]:hidden py-1 text-[var(--acid)]/80">
        <ArrowDown className="w-4 h-4" />
      </div>
    </div>
  );
}

function MergeDownConnector() {
  return (
    <div className="flex justify-center" aria-hidden="true">
      <div className="hidden min-[420px]:block w-full h-7">
        <svg viewBox="0 0 200 28" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M49 0 V14 H100 M151 0 V14 H100 V26"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <polygon points="100,28 96.5,22 103.5,22" fill="var(--acid)" fillOpacity="0.85" />
        </svg>
      </div>
      <div className="min-[420px]:hidden py-1 text-[var(--acid)]/80">
        <ArrowDown className="w-4 h-4" />
      </div>
    </div>
  );
}

function VerticalConnector() {
  return (
    <div className="flex justify-center py-1 text-[var(--acid)]/80" aria-hidden="true">
      <ArrowDown className="w-4 h-4" />
    </div>
  );
}

function RagPipelineGroup({
  subheading,
  stages,
}: {
  subheading: string;
  stages: RagStage[];
}) {
  return (
    <div className="space-y-3">
      <span className="block lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--smoke)]">
        {subheading}
      </span>

      <div className="flex flex-col sm:flex-row items-stretch gap-1.5">
        {stages.map((stage, idx) => (
          <div
            key={stage.step}
            className="flex flex-col sm:flex-row items-stretch sm:items-center flex-1 min-w-0 gap-1.5"
          >
            <div
              className={`flex-1 min-w-0 h-full rounded-md border p-2.5 flex flex-col justify-between gap-2 ${
                stage.highlighted
                  ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.07)]'
                  : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="lp-font-mono text-[10px] text-[var(--acid)]">{stage.step}</span>
                <span className={stage.highlighted ? 'text-[var(--acid)]' : 'text-[var(--smoke)]'}>
                  {stage.icon}
                </span>
              </div>
              <p className="text-[11.5px] font-medium leading-[1.35] text-[var(--bone)] break-words">
                {stage.label}
              </p>
            </div>

            {idx < stages.length - 1 && (
              <div
                className="flex items-center justify-center shrink-0 text-[var(--acid)]/75"
                aria-hidden="true"
              >
                <ArrowRight className="hidden sm:block w-3.5 h-3.5" />
                <ArrowDown className="sm:hidden w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CocoCarePipelines() {
  const prefersReduced = useReducedMotion();

  const panelReveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: false, amount: 0.12 },
          transition: { duration: 0.6, delay, ease: REVEAL_EASE },
        };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
      {/* AI Pipeline 01 — Disease Assessment */}
      <motion.section
        {...panelReveal(0)}
        aria-labelledby="coco-pipeline-01-heading"
        className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(236,234,228,0.08)]">
            <h4
              id="coco-pipeline-01-heading"
              className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
            >
              AI Pipeline 01 · Disease Assessment
            </h4>
          </div>

          <div className="flex flex-col">
            {/* STEP 01 — Starting Point */}
            <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2.5">
              <User className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
              <span className="text-[13px] font-medium text-[var(--bone)]">
                Farmer selects diagnosis
              </span>
            </div>

            <BranchDownConnector />

            {/* STEP 02 — Diagnostic Inputs */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
              <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2.5">
                <Leaf className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
                <span className="text-[13px] font-medium text-[var(--bone)]">Leaf image</span>
              </div>
              <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2.5">
                <ClipboardList
                  className="w-4 h-4 text-[var(--acid)] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[13px] font-medium text-[var(--bone)]">Symptom form</span>
              </div>
            </div>

            <MergeDownConnector />

            {/* STEP 03 — Highlighted Diagnosis Processing */}
            <div className="rounded-md border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.07)] px-4 py-3 text-center space-y-1">
              <div className="flex items-center justify-center gap-2">
                <BarChart3 className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
                <span className="text-[13.5px] font-semibold text-[var(--bone)]">
                  Leaf diagnosis score
                </span>
              </div>
              <p className="text-[12px] text-[var(--acid)]">
                Azure Custom Vision + weighted symptom score
              </p>
            </div>

            <VerticalConnector />

            {/* STEP 04 — Report Creation */}
            <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2.5">
              <FileText className="w-4 h-4 text-[var(--smoke)] shrink-0" aria-hidden="true" />
              <span className="text-[13px] font-medium text-[var(--bone)]">
                Structured report (pending review)
              </span>
            </div>

            <VerticalConnector />

            {/* STEP 05 — Human Verification */}
            <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2.5">
              <UserCheck className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
              <span className="text-[13px] font-medium text-[var(--bone)]">
                Agricultural officer review
              </span>
            </div>

            <BranchDownConnector />

            {/* STEP 06 — Final Outcomes */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3">
              <div className="rounded-md border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.07)] px-3.5 py-2.5 flex items-center justify-center gap-2">
                <CheckCircle2
                  className="w-4 h-4 text-[var(--acid)] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[12.5px] font-semibold text-[var(--bone)]">
                  Verified · alerts sent
                </span>
              </div>
              <div className="rounded-md border border-[rgba(236,234,228,0.14)] bg-[var(--panel)] px-3.5 py-2.5 flex items-center justify-center gap-2">
                <XCircle className="w-4 h-4 text-[var(--smoke)] shrink-0" aria-hidden="true" />
                <span className="text-[12.5px] font-medium text-[var(--smoke)]">
                  Rejected · no alert
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Supporting Note */}
        <p className="text-[12px] leading-[1.5] text-[var(--smoke)] pt-3 border-t border-[rgba(236,234,228,0.08)]">
          Stem, bud and fruit assessments use separate symptom-questionnaire workflows.
        </p>
      </motion.section>

      {/* AI Pipeline 02 — RAG Knowledge Retrieval */}
      <motion.section
        {...panelReveal(0.06)}
        aria-labelledby="coco-pipeline-02-heading"
        className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 flex flex-col justify-between gap-5"
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[rgba(236,234,228,0.08)]">
            <h4
              id="coco-pipeline-02-heading"
              className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
            >
              AI Pipeline 02 · RAG Knowledge Retrieval
            </h4>
          </div>

          <RagPipelineGroup subheading="Offline ingestion" stages={OFFLINE_INGESTION_STAGES} />

          <div className="border-t border-[rgba(236,234,228,0.08)] pt-5">
            <RagPipelineGroup subheading="Runtime query" stages={RUNTIME_QUERY_STAGES} />
          </div>
        </div>

        {/* Supporting Note */}
        <p className="flex items-center gap-2 text-[12px] leading-[1.5] text-[var(--smoke)] pt-3 border-t border-[rgba(236,234,228,0.08)]">
          <Info className="w-3.5 h-3.5 text-[var(--acid)]/80 shrink-0" aria-hidden="true" />
          <span>Keyword fallback when vector results are weak.</span>
        </p>
      </motion.section>
    </div>
  );
}
