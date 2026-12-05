import type { ReactNode } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  CloudSun,
  Database,
  Leaf,
  MessageCircle,
  Monitor,
  Server,
  Users,
} from 'lucide-react';

function ArchCard({
  label,
  title,
  items,
  icon,
  highlighted = false,
}: {
  label: string;
  title: string;
  items: string[];
  icon: ReactNode;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-md border p-4 sm:p-5 h-full flex flex-col justify-between gap-3 ${
        highlighted
          ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)] shadow-[0_0_28px_rgba(212,255,63,0.08)]'
          : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
            {label}
          </span>
          <span className={highlighted ? 'text-[var(--acid)]' : 'text-[var(--smoke)]'}>
            {icon}
          </span>
        </div>
        <h4 className="text-[16.5px] font-semibold text-[var(--bone)] leading-[1.25]">{title}</h4>
      </div>

      <ul className="space-y-1.5 text-[12.5px] leading-[1.45] text-[var(--smoke)] pt-2 border-t border-[rgba(236,234,228,0.08)]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="text-[var(--acid)] shrink-0" aria-hidden="true">
              —
            </span>
            <span className={highlighted ? 'text-[var(--bone)]/90' : ''}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HorizontalConnector({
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
        <span className="lp-font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--acid)]/90 whitespace-nowrap">
          {label}
        </span>
      </div>
      <div className="flex lg:hidden items-center gap-2">
        <ArrowDown className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
        <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--acid)]/90">
          {label}
        </span>
      </div>
    </div>
  );
}

export function CocoCareArchitectureDiagram() {
  return (
    <div className="space-y-2">
      {/* LEVEL 01 — Application Entry Layer */}
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_auto_0.95fr_auto_1.2fr] items-stretch gap-2.5 lg:gap-3">
        <ArchCard
          label="USER INTERFACES"
          title="Role-Based Dashboards"
          icon={<Users className="w-4 h-4" aria-hidden="true" />}
          items={['Farmer', 'Agricultural Officer', 'Administrator']}
        />

        <HorizontalConnector label="REACT + TS" />

        <ArchCard
          label="FRONTEND CLIENT"
          title="React 18 + REST API Client"
          icon={<Monitor className="w-4 h-4" aria-hidden="true" />}
          items={['React + TypeScript', 'Axios + TanStack Query']}
        />

        <HorizontalConnector label="JWT / RBAC" bidirectional />

        <ArchCard
          label="MODULAR MONOLITHIC API"
          title="Node.js + Express API"
          icon={<Server className="w-4 h-4" aria-hidden="true" />}
          items={[
            'Routes → Controllers → Services → Repositories',
            'JWT Authentication / RBAC + Zod Validation',
          ]}
          highlighted
        />
      </div>

      {/* Shared Branching Connector: Backend API -> 4 Functional Modules */}
      <div className="hidden lg:block w-full h-9" aria-hidden="true">
        <svg viewBox="0 0 400 36" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M324 0 V15 M49 15 H351 M49 15 V33 M150 15 V33 M250 15 V33 M351 15 V33"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          {[49, 150, 250, 351].map((x) => (
            <polygon
              key={x}
              points={`${x},36 ${x - 3.5},29 ${x + 3.5},29`}
              fill="var(--acid)"
              fillOpacity="0.85"
            />
          ))}
        </svg>
      </div>
      <div className="flex lg:hidden justify-center py-2 text-[var(--acid)]/80" aria-hidden="true">
        <ArrowDown className="w-4 h-4" />
      </div>

      {/* LEVEL 02 — Backend Functional Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-stretch gap-3.5">
        <ArchCard
          label="DIAGNOSIS MODULE"
          title="Vision & Symptom Engine"
          icon={<Leaf className="w-4 h-4" aria-hidden="true" />}
          items={[
            'Azure Custom Vision (Leaf)',
            'Weighted Symptom Scoring',
            'AWS S3 (Optional Image Storage)',
          ]}
        />

        <ArchCard
          label="RAG CHAT MODULE"
          title="AI Retrieval & Inference"
          icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
          items={[
            'Gemini Embeddings (768-d)',
            'pgvector Cosine Search',
            'Groq (Llama 3.3 70B)',
          ]}
          highlighted
        />

        <ArchCard
          label="REPORTING MODULE"
          title="Verification & Monitoring"
          icon={<Activity className="w-4 h-4" aria-hidden="true" />}
          items={[
            'PostgreSQL Disease Reports',
            'Haversine Proximity Alerts',
            'Leaflet Heatmap Queries',
          ]}
        />

        <ArchCard
          label="WEATHER SERVICE"
          title="External Integration"
          icon={<CloudSun className="w-4 h-4" aria-hidden="true" />}
          items={['OpenWeatherMap API', 'Farm-Location Forecasts & Tips']}
        />
      </div>

      {/* Downward Arrows: 4 Functional Modules -> Database Layer */}
      <div
        className="hidden lg:grid grid-cols-4 gap-3.5 py-1.5 text-[var(--acid)]/80"
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="flex justify-center">
            <ArrowDown className="w-4 h-4" />
          </div>
        ))}
      </div>
      <div
        className="hidden md:grid lg:hidden grid-cols-2 gap-3.5 py-1.5 text-[var(--acid)]/80"
        aria-hidden="true"
      >
        {[0, 1].map((idx) => (
          <div key={idx} className="flex justify-center">
            <ArrowDown className="w-4 h-4" />
          </div>
        ))}
      </div>
      <div className="flex md:hidden justify-center py-1.5 text-[var(--acid)]/80" aria-hidden="true">
        <ArrowDown className="w-4 h-4" />
      </div>

      {/* LEVEL 03 — Database Layer */}
      <div className="rounded-md border border-[var(--acid)]/45 bg-[rgba(212,255,63,0.04)] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[rgba(236,234,228,0.08)]">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
            <span className="lp-font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--acid)]">
              DATABASE LAYER · POSTGRESQL 16 + PGVECTOR
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] p-3.5 space-y-1">
            <p className="text-[13.5px] font-semibold text-[var(--bone)]">Farms &amp; Reports</p>
            <p className="text-[12.5px] leading-[1.5] text-[var(--smoke)]">
              Coordinates, diagnoses &amp; officer verification states.
            </p>
          </div>
          <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] p-3.5 space-y-1">
            <p className="text-[13.5px] font-semibold text-[var(--bone)]">
              Alerts &amp; Notifications
            </p>
            <p className="text-[12.5px] leading-[1.5] text-[var(--smoke)]">
              AI-suspected vs officer-verified proximity alerts.
            </p>
          </div>
          <div className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] p-3.5 space-y-1">
            <p className="text-[13.5px] font-semibold text-[var(--bone)]">Knowledge Documents</p>
            <p className="text-[12.5px] leading-[1.5] text-[var(--smoke)]">
              Chunked CRI advisories &amp; 768-d pgvector embeddings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
