import type { ReactNode } from 'react';
import {
  Archive,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  Award,
  BookmarkCheck,
  Cloud,
  Cpu,
  Database,
  FileText,
  FolderArchive,
  GitBranch,
  Globe,
  HardDrive,
  Image as ImageIcon,
  Layers,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

function FlowCard({
  label,
  eyebrow,
  subtitle,
  icon,
  highlighted = false,
  compact = false,
}: {
  label: string;
  eyebrow?: string;
  subtitle?: string;
  icon?: ReactNode;
  highlighted?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`rounded-md border text-center flex flex-col items-center justify-center ${
        compact ? 'px-2.5 py-2.5 gap-1' : 'px-3.5 py-3 gap-1.5'
      } ${
        highlighted
          ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)] shadow-[0_0_24px_rgba(212,255,63,0.07)]'
          : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
      }`}
    >
      {eyebrow && (
        <span className="lp-font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--acid)]">
          {eyebrow}
        </span>
      )}
      <div className="flex items-center justify-center gap-2">
        {icon && (
          <span
            className={highlighted ? 'text-[var(--acid)] shrink-0' : 'text-[var(--smoke)] shrink-0'}
          >
            {icon}
          </span>
        )}
        <span
          className={`${
            compact ? 'text-[12px] leading-[1.3]' : 'text-[13px] leading-[1.35]'
          } ${highlighted ? 'font-semibold text-[var(--bone)]' : 'font-medium text-[var(--bone)]'}`}
        >
          {label}
        </span>
      </div>
      {subtitle && <p className="text-[11px] text-[var(--smoke)] leading-[1.35]">{subtitle}</p>}
    </div>
  );
}

function DownArrow() {
  return (
    <div className="flex justify-center py-1 text-[var(--acid)]/80" aria-hidden="true">
      <ArrowDown className="w-4 h-4" />
    </div>
  );
}

function SplitMergeConnector({
  mode,
}: {
  mode: 'split-2' | 'merge-2' | 'split-3' | 'merge-3' | 'split-4' | 'merge-4';
}) {
  const isMerge = mode.startsWith('merge');
  const count = Number(mode.split('-')[1]);
  const xs = count === 2 ? [50, 150] : count === 3 ? [33, 100, 167] : [25, 75, 125, 175];

  return (
    <div className="flex justify-center" aria-hidden="true">
      <div className="hidden sm:block w-full h-6">
        <svg viewBox="0 0 200 24" preserveAspectRatio="none" className="w-full h-full">
          {!isMerge ? (
            <>
              <path
                d={`M100 0 V11 M${xs[0]} 11 H${xs[xs.length - 1]} ${xs
                  .map((x) => `M${x} 11 V22`)
                  .join(' ')}`}
                fill="none"
                stroke="var(--acid)"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              {xs.map((x) => (
                <polygon
                  key={x}
                  points={`${x},24 ${x - 3},18 ${x + 3},18`}
                  fill="var(--acid)"
                  fillOpacity="0.85"
                />
              ))}
            </>
          ) : (
            <>
              <path
                d={`${xs.map((x) => `M${x} 0 V11`).join(' ')} M${xs[0]} 11 H${
                  xs[xs.length - 1]
                } M100 11 V22`}
                fill="none"
                stroke="var(--acid)"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              <polygon points="100,24 97,18 103,18" fill="var(--acid)" fillOpacity="0.85" />
            </>
          )}
        </svg>
      </div>
      <div className="sm:hidden py-1 text-[var(--acid)]/80">
        <ArrowDown className="w-4 h-4" />
      </div>
    </div>
  );
}

export function AltEraArchitectureDiagram() {
  return (
    <div className="space-y-4">
      {/* Zone 01 — Frontend Access Layer */}
      <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[rgba(236,234,228,0.08)]">
          <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)]">
            FRONTEND ACCESS LAYER
          </span>
          <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--smoke)]">
            VERCEL DEPLOYMENT · HOSTS FRONTEND
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[160px_auto_minmax(0,1fr)_auto_210px] gap-3 items-center">
          <FlowCard
            eyebrow="USER"
            label="Player"
            icon={<User className="w-4 h-4" aria-hidden="true" />}
          />

          <div className="flex justify-center text-[var(--acid)]/80" aria-hidden="true">
            <ArrowRight className="hidden md:block w-4 h-4" />
            <ArrowDown className="md:hidden w-4 h-4" />
          </div>

          <FlowCard
            eyebrow="FRONTEND"
            label="Next.js 16 + React 19 Frontend"
            subtitle="Hosted on Vercel"
            icon={<Globe className="w-4 h-4" aria-hidden="true" />}
            highlighted
          />

          <div className="flex justify-center text-[var(--acid)]/80" aria-hidden="true">
            <ArrowRight className="hidden md:block w-4 h-4" />
            <ArrowDown className="md:hidden w-4 h-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
            <FlowCard
              label="Convex Client"
              icon={<Layers className="w-3.5 h-3.5" aria-hidden="true" />}
              compact
            />
            <FlowCard
              label="Convex Auth"
              icon={<ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />}
              compact
            />
          </div>
        </div>
      </div>

      {/* Real-time Connector Row */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-[10.5px] lp-font-mono uppercase tracking-[0.08em] text-[var(--acid)] py-0.5">
        <span className="inline-flex items-center gap-1.5">
          <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>QUERIES (REAL-TIME SYNC)</span>
        </span>
        <span className="text-[var(--dim)]">·</span>
        <span className="inline-flex items-center gap-1.5">
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          <span>MUTATIONS</span>
        </span>
        <span className="text-[var(--dim)]">·</span>
        <span className="inline-flex items-center gap-1.5">
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          <span>NODE ACTIONS</span>
        </span>
      </div>

      {/* Zone 02 & Zone 03 — Convex Cloud Backend + Data & External AI Services */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_280px] gap-3 items-stretch">
        {/* Convex Cloud Backend Container */}
        <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[rgba(236,234,228,0.08)]">
            <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)]">
              CONVEX CLOUD BACKEND
            </span>
            <Cloud className="w-4 h-4 text-[var(--acid)]/80" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <FlowCard label="Queries" compact />
            <FlowCard label="Mutations" compact />
            <FlowCard label="Node Actions" highlighted compact />
          </div>

          <div className="flex justify-center text-[var(--acid)]/80" aria-hidden="true">
            <ArrowDown className="w-4 h-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-md border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)] shadow-[0_0_24px_rgba(212,255,63,0.07)] px-4 py-3 flex items-center gap-3">
              <Database className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--bone)]">Convex Database</p>
                <p className="text-[11.5px] text-[var(--smoke)]">Queries, Mutations &amp; Actions</p>
              </div>
            </div>
            <div className="rounded-md border border-[rgba(236,234,228,0.14)] bg-[var(--panel)] px-4 py-3 flex items-center gap-3">
              <Archive className="w-4 h-4 text-[var(--smoke)] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[var(--bone)]">Convex File Storage</p>
                <p className="text-[11.5px] text-[var(--smoke)]">Uploaded Artifact Media</p>
              </div>
            </div>
          </div>
        </div>

        {/* Connector from Node Actions -> External AI Services */}
        <div className="flex items-center justify-center text-[var(--acid)]/80 py-1 lg:py-0" aria-hidden="true">
          <ArrowRight className="hidden lg:block w-4 h-4" />
          <ArrowDown className="lg:hidden w-4 h-4" />
        </div>

        {/* External AI Services Container */}
        <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[rgba(236,234,228,0.08)]">
            <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)]">
              EXTERNAL AI SERVICES
            </span>
            <Cpu className="w-4 h-4 text-[var(--acid)]/80" aria-hidden="true" />
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            <span className="lp-font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--smoke)]">
              INVOKED VIA NODE ACTIONS
            </span>
            <FlowCard
              label="Groq AI - Text & Vision"
              icon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
              highlighted
            />
            <FlowCard
              label="Serper Images"
              icon={<ImageIcon className="w-4 h-4" aria-hidden="true" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AltEraWorkflowsDiagram() {
  const prefersReduced = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: false, amount: 0.12 },
          transition: { duration: 0.6, delay, ease: REVEAL_EASE },
        };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* AI PIPELINE 01 — WHAT-IF SIMULATION */}
        <motion.section
          {...reveal(0)}
          aria-labelledby="altera-pipeline-01-heading"
          className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 flex flex-col gap-4"
        >
          <div className="pb-3 border-b border-[rgba(236,234,228,0.08)]">
            <h4
              id="altera-pipeline-01-heading"
              className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
            >
              AI PIPELINE 01 · WHAT-IF SIMULATION
            </h4>
          </div>

          <div className="flex flex-col flex-1 justify-between">
            {/* Row 1 — Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <FlowCard label="Select Historical Incident" compact />
              <FlowCard label="Enter What-if Question" compact />
            </div>

            <SplitMergeConnector mode="merge-2" />

            {/* Row 2 — Phase 1 */}
            <FlowCard
              label="AI PHASE 1"
              icon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
              highlighted
            />

            <SplitMergeConnector mode="split-4" />

            {/* Row 3 — Phase 1 Outputs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <FlowCard label="Chaos Score" compact />
              <FlowCard label="Immediate Ripple Effects" compact />
              <FlowCard label="Generational Changes" compact />
              <FlowCard label="Branching Decisions" compact />
            </div>

            <SplitMergeConnector mode="merge-4" />

            {/* Row 4 — User Decision */}
            <FlowCard
              label="User Selects a Branch"
              icon={<GitBranch className="w-4 h-4" aria-hidden="true" />}
            />

            <DownArrow />

            {/* Row 5 — Phase 2 */}
            <FlowCard
              label="AI PHASE 2"
              icon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
              highlighted
            />

            <SplitMergeConnector mode="split-3" />

            {/* Row 6 — Phase 2 Outputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <FlowCard label="Global Consequences" compact />
              <FlowCard label="Lost vs Gained Ledger" compact />
              <FlowCard label="Relic Concept Prompt" compact />
            </div>

            <SplitMergeConnector mode="merge-3" />

            {/* Row 7 — Final Action */}
            <FlowCard
              label="Save / Edit / Publish"
              icon={<FolderArchive className="w-4 h-4" aria-hidden="true" />}
            />
          </div>
        </motion.section>

        {/* AI PIPELINE 02 — MUSEUM ARTIFACT ANALYSIS */}
        <motion.section
          {...reveal(0.06)}
          aria-labelledby="altera-pipeline-02-heading"
          className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 flex flex-col gap-4"
        >
          <div className="pb-3 border-b border-[rgba(236,234,228,0.08)]">
            <h4
              id="altera-pipeline-02-heading"
              className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
            >
              AI PIPELINE 02 · MUSEUM ARTIFACT ANALYSIS
            </h4>
          </div>

          <div className="flex flex-col flex-1 justify-between">
            {/* Row 1 — Upload Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <FlowCard
                label="Upload Artifact Photo"
                icon={<Upload className="w-3.5 h-3.5" aria-hidden="true" />}
                compact
              />
              <FlowCard
                label="Upload Optional Label Photo"
                icon={<FileText className="w-3.5 h-3.5" aria-hidden="true" />}
                compact
              />
            </div>

            <SplitMergeConnector mode="merge-2" />

            {/* Row 2 — File Handling */}
            <FlowCard
              label="Convex File Storage"
              icon={<HardDrive className="w-4 h-4" aria-hidden="true" />}
            />

            <DownArrow />

            {/* Row 3 — AI Vision Stage */}
            <FlowCard
              label="Groq Vision Analysis"
              icon={<ScanSearch className="w-4 h-4" aria-hidden="true" />}
              highlighted
            />

            <SplitMergeConnector mode="split-2" />

            {/* Row 4 — Extraction Outputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <FlowCard label="Artifact Name, Type & Era" compact />
              <FlowCard label="Historical Context & Confidence" compact />
            </div>

            <SplitMergeConnector mode="merge-2" />

            {/* Row 5 — User Review */}
            <FlowCard label="User Reviews Extracted Information" compact />

            <DownArrow />

            {/* Row 6 — Duration Suggestions */}
            <FlowCard label="AI Suggests 4 Time Durations" compact />

            <DownArrow />

            {/* Row 7 — Final Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2 items-center">
              <FlowCard label="Generate Alternate Timeline" compact />
              <div className="flex justify-center text-[var(--acid)]/80" aria-hidden="true">
                <ArrowRight className="hidden sm:block w-4 h-4" />
                <ArrowDown className="sm:hidden w-4 h-4" />
              </div>
              <FlowCard
                label="Save Simulation"
                icon={<BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />}
                highlighted
                compact
              />
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export function AltEraRecognitionCard({
  title,
  event,
  team,
}: {
  title: string;
  event: string;
  team: string;
}) {
  return (
    <div className="rounded-md border border-[var(--acid)]/50 bg-[rgba(212,255,63,0.05)] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-md border border-[var(--acid)]/45 bg-[rgba(212,255,63,0.08)] flex items-center justify-center shrink-0 text-[var(--acid)]">
          <Award className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h3 className="text-[20px] sm:text-[22px] font-semibold text-[var(--bone)] leading-[1.2]">
            {title}
          </h3>
          <p className="text-[15px] text-[var(--bone)]/85">{event}</p>
        </div>
      </div>
      <span className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)] shrink-0">
        {team}
      </span>
    </div>
  );
}
