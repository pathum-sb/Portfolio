import { ArrowDown, ArrowLeftRight, ArrowRight } from 'lucide-react';
import type { EngineeringCaseStudy } from '../../data/caseStudies';
import { AltEraArchitectureDiagram, AltEraWorkflowsDiagram } from './AltEraDiagrams';
import { CocoCareArchitectureDiagram } from './CocoCareArchitectureDiagram';
import { CocoCarePipelines } from './CocoCarePipelines';
import { SmartHelmetArchitectureDiagram, SmartHelmetPipelines } from './SmartHelmetDiagrams';

interface ArchitectureDiagramProps {
  architecture: EngineeringCaseStudy['architecture'];
}

function ArchBox({
  badge,
  title,
  items,
  accent = false,
}: {
  badge: string;
  title: string;
  items: string[];
  accent?: boolean;
}) {
  return (
    <div
      className={`p-5 border h-full flex flex-col ${
        accent
          ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.04)]'
          : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
      }`}
    >
      <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)]">
        {badge}
      </span>
      <h4 className="mt-1.5 text-[18px] font-semibold text-[var(--bone)] leading-[1.2]">
        {title}
      </h4>
      <ul className="mt-4 space-y-2 text-[13.5px] text-[var(--smoke)]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[7px] w-1.5 h-1.5 bg-[var(--acid)] shrink-0"
            />
            <span className="text-[var(--bone)]/90 leading-[1.45]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Connector({
  label,
  bidirectional = false,
}: {
  label: string;
  bidirectional?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-2 lg:py-0 lg:px-1 text-center shrink-0">
      <div className="hidden lg:flex flex-col items-center gap-1.5 px-1">
        {bidirectional ? (
          <ArrowLeftRight className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
        ) : (
          <ArrowRight className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
        )}
        <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--smoke)] max-w-[13ch] leading-[1.3]">
          {label}
        </span>
      </div>
      <div className="flex lg:hidden items-center gap-2">
        <ArrowDown className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
        <span className="lp-font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--smoke)]">
          {label}
        </span>
      </div>
    </div>
  );
}

export function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  return (
    <div className="space-y-8">
      {architecture.subheading && (
        <p className="text-[22px] sm:text-[26px] font-medium leading-[1.28] text-[var(--bone)] max-w-[46ch]">
          {architecture.subheading}
        </p>
      )}

      {architecture.summaryParagraphs && architecture.summaryParagraphs.length > 0 ? (
        <div className="space-y-3.5 text-[16px] leading-[1.65] text-[var(--smoke)] max-w-[68ch]">
          {architecture.summaryParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <p className="text-[16px] leading-[1.65] text-[var(--smoke)] max-w-[66ch]">
          {architecture.summary}
        </p>
      )}

      {/* Visual Architecture Diagram */}
      <div
        role="img"
        aria-label={
          architecture.variant === 'teddy'
            ? 'TEDDY Mobile verified system architecture diagram'
            : architecture.variant === 'coco-care'
              ? 'Coco Care verified system architecture diagram'
              : architecture.variant === 'altera'
                ? 'AltEra verified system architecture diagram'
                : architecture.variant === 'smart-helmet'
                  ? 'Smart Construction Worker Helmet system architecture diagram'
                  : 'ClearFix Mobile verified system architecture diagram'
        }
        className="border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.7)] p-5 sm:p-7 lg:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[rgba(236,234,228,0.08)]">
          <span className="lp-font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--acid)]">
            {architecture.variant === 'teddy'
              ? 'ARCH // TEDDY MOBILE RETAIL ERP'
              : architecture.variant === 'coco-care'
                ? 'ARCH // COCO CARE AGRICULTURAL AI PLATFORM'
                : architecture.variant === 'altera'
                  ? 'ARCH // ALTERA SIMULATION PLATFORM'
                  : architecture.variant === 'smart-helmet'
                    ? 'ARCH // SMART CONSTRUCTION HELMET IOT SYSTEM'
                    : 'ARCH // CLEARFIX MOBILE CLOUD POS'}
          </span>
          {architecture.variant !== 'altera' && architecture.variant !== 'smart-helmet' && (
            <span className="lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)]">
              Verified Production Topology
            </span>
          )}
        </div>

        {architecture.variant === 'teddy' ? (
          <div className="space-y-6">
            {/* Primary ERP Flow */}
            <div>
              <span className="block lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)] mb-3">
                01 · Core Retail ERP Flow
              </span>
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1.25fr_auto_0.9fr] items-stretch gap-3">
                <ArchBox
                  badge="Vercel Frontend"
                  title="React 18 SPA"
                  items={['React 18', 'JavaScript', 'Vite', 'React Router', 'Vanilla CSS']}
                />
                <Connector label="HTTPS / JWT" bidirectional />
                <ArchBox
                  badge="Supabase Backend"
                  title="Data, Auth & Edge Layer"
                  items={[
                    'Supabase Auth (authentication & sessions)',
                    'PostgreSQL (operational & financial records)',
                    'Deno Edge Functions (privileged admin ops)',
                  ]}
                  accent
                />
                <Connector label="Hosted On" />
                <ArchBox
                  badge="Infrastructure"
                  title="Cloud Deployment"
                  items={['Vercel frontend deployment', 'Supabase backend infrastructure']}
                />
              </div>
            </div>

            {/* Attendance Subsystem Flow */}
            <div className="pt-6 border-t border-[rgba(236,234,228,0.08)]">
              <span className="block lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)] mb-3">
                02 · Workforce Attendance Flow
              </span>
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3">
                <ArchBox
                  badge="Desktop App"
                  title="C# (.NET) QR Generator"
                  items={['Generates rotating attendance QR tokens']}
                />
                <Connector label="Rotating QR" />
                <ArchBox
                  badge="Employee Device"
                  title="Mobile Web QR Scanner"
                  items={['Scans displayed token via mobile browser']}
                />
                <Connector label="Supabase RPC" />
                <ArchBox
                  badge="PostgreSQL RPC"
                  title="Attendance Processor"
                  items={['Processes & persists verified attendance events']}
                  accent
                />
              </div>
            </div>
          </div>
        ) : architecture.variant === 'coco-care' ? (
          <CocoCareArchitectureDiagram />
        ) : architecture.variant === 'altera' ? (
          <AltEraArchitectureDiagram />
        ) : architecture.variant === 'smart-helmet' ? (
          <SmartHelmetArchitectureDiagram />
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_auto_1fr_auto_1.1fr_auto_1.1fr] items-stretch gap-3">
              <ArchBox
                badge="Frontend"
                title="Client Application"
                items={['React', 'TypeScript']}
              />
              <Connector label="JWT / API" bidirectional />
              <ArchBox
                badge="Security"
                title="Access Control"
                items={[
                  'Supabase Authentication',
                  'Row-Level Security (RLS)',
                  'Role-Based Access Control (RBAC)',
                ]}
              />
              <Connector label="Server Logic" />
              <ArchBox
                badge="Backend"
                title="Supabase & PostgreSQL"
                items={[
                  'Supabase',
                  'PostgreSQL',
                  'PL/pgSQL stored procedures',
                  'Deno Edge Functions',
                ]}
                accent
              />
              <Connector label="Enforces" />
              <ArchBox
                badge="Financial Processing"
                title="Integrity Guarantees"
                items={[
                  'Atomic database transactions',
                  'Financial audit logging',
                ]}
                accent
              />
            </div>
          </div>
        )}
      </div>

      {/* Coco Care Dedicated AI Pipelines */}
      {architecture.variant === 'coco-care' && <CocoCarePipelines />}

      {/* AltEra Dedicated AI Workflows */}
      {architecture.variant === 'altera' && (
        <div id="workflows" className="pt-2 space-y-4">
          <h4 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)]">
            04 · AI Workflows
          </h4>
          <AltEraWorkflowsDiagram />
        </div>
      )}

      {/* Smart Helmet Telemetry & Safety Alert Pipelines */}
      {architecture.variant === 'smart-helmet' && (
        <div id="pipelines" className="pt-2 space-y-4">
          <SmartHelmetPipelines />
        </div>
      )}

      {/* Verified Relationships Ledger */}
      {architecture.relationships.length > 0 && (
        <div className="pt-2">
          <h4 className="lp-font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--smoke)] mb-4">
            Verified System Relationships
          </h4>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 border-t border-[rgba(236,234,228,0.08)]">
            {architecture.relationships.map((relation, idx) => (
              <li
                key={relation}
                className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3 py-3.5 border-b border-[rgba(236,234,228,0.08)] text-[14.5px] leading-[1.55] text-[var(--bone)]/90"
              >
                <span className="lp-font-mono text-[12px] text-[var(--acid)] pt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{relation}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
      {architecture.objective && (
        <div className="pl-5 border-l-2 border-[var(--acid)] max-w-[66ch]">
          <span className="block lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)] mb-1">
            Architecture Objective
          </span>
          <p className="text-[15.5px] leading-[1.6] text-[var(--bone)]">
            {architecture.objective}
          </p>
        </div>
      )}
    </div>
  );
}
