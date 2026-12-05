import type { ReactNode } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Cpu,
  Database,
  Flame,
  HardHat,
  Layers,
  Monitor,
  Moon,
  Radio,
  Server,
  ShieldAlert,
  ShieldCheck,
  Siren,
  UserCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

function LayerCard({
  step,
  label,
  title,
  items,
  icon,
  highlighted = false,
}: {
  step: string;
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
          ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)] shadow-[0_0_24px_rgba(212,255,63,0.07)]'
          : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
            {step} · {label}
          </span>
          <span className={highlighted ? 'text-[var(--acid)]' : 'text-[var(--smoke)]'}>
            {icon}
          </span>
        </div>
        <h4 className="text-[16px] font-semibold text-[var(--bone)] leading-[1.25]">{title}</h4>
      </div>

      <ul className="flex flex-wrap gap-1.5 pt-2 border-t border-[rgba(236,234,228,0.08)]">
        {items.map((item) => (
          <li
            key={item}
            className={`px-2.5 py-1 rounded text-[11.5px] border ${
              highlighted
                ? 'border-[var(--acid)]/35 bg-[rgba(9,9,10,0.6)] text-[var(--bone)]'
                : 'border-[rgba(236,234,228,0.1)] bg-[rgba(9,9,10,0.45)] text-[var(--smoke)]'
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function VerticalArrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-1.5" aria-hidden="true">
      <ArrowDown className="w-4 h-4 text-[var(--acid)]/85 shrink-0" />
      {label && (
        <span className="lp-font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--smoke)]">
          {label}
        </span>
      )}
    </div>
  );
}

export function SmartHelmetArchitectureDiagram() {
  return (
    <div className="space-y-2">
      {/* 01 — Edge Layer */}
      <LayerCard
        step="LAYER 01"
        label="Edge Layer"
        title="NodeMCU ESP8266 Smart Helmet"
        icon={<HardHat className="w-4 h-4" aria-hidden="true" />}
        items={[
          'NodeMCU ESP8266',
          'DHT11',
          'MPU6050',
          'LDR',
          'HC-SR04',
          'SOS Button',
          'LED Headlamp & Buzzer',
        ]}
      />

      <VerticalArrow label="HTTP POST /api/data · Structured JSON (3s interval)" />

      {/* 02 — Backend Layer */}
      <LayerCard
        step="LAYER 02"
        label="Backend Layer"
        title="Node.js + Express Telemetry & Safety Engine"
        icon={<Server className="w-4 h-4" aria-hidden="true" />}
        items={[
          'Node.js + Express',
          'Device Authentication (SHA-256)',
          'AJV Validation',
          'Sensor Processing',
          'Safety Rules Engine',
        ]}
        highlighted
      />

      {/* Split into Data Layer & Real-Time Layer */}
      <div className="hidden sm:block w-full h-7" aria-hidden="true">
        <svg viewBox="0 0 200 28" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M100 0 V13 H50 V26 M100 13 H150 V26"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <polygon points="50,28 46.5,22 53.5,22" fill="var(--acid)" fillOpacity="0.85" />
          <polygon points="150,28 146.5,22 153.5,22" fill="var(--acid)" fillOpacity="0.85" />
        </svg>
      </div>
      <div className="sm:hidden">
        <VerticalArrow />
      </div>

      {/* 03 & 04 — Data Layer & Real-Time Layer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
        <LayerCard
          step="LAYER 03"
          label="Data Layer"
          title="MongoDB Persistence & TTL Retention"
          icon={<Database className="w-4 h-4" aria-hidden="true" />}
          items={['MongoDB', 'Telemetry', 'Alerts', 'Devices', 'Users']}
        />
        <LayerCard
          step="LAYER 04"
          label="Real-Time Layer"
          title="Socket.IO Event Broadcasting"
          icon={<Radio className="w-4 h-4" aria-hidden="true" />}
          items={['Socket.IO', 'Telemetry Events', 'Critical Alerts', 'Configuration Updates']}
          highlighted
        />
      </div>

      {/* Merge into Presentation Layer */}
      <div className="hidden sm:block w-full h-7" aria-hidden="true">
        <svg viewBox="0 0 200 28" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M50 0 V14 H100 M150 0 V14 H100 V26"
            fill="none"
            stroke="var(--acid)"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <polygon points="100,28 96.5,22 103.5,22" fill="var(--acid)" fillOpacity="0.85" />
        </svg>
      </div>
      <div className="sm:hidden">
        <VerticalArrow />
      </div>

      {/* 05 — Presentation Layer */}
      <LayerCard
        step="LAYER 05"
        label="Presentation Layer"
        title="React + TypeScript Safety Dashboard"
        icon={<Monitor className="w-4 h-4" aria-hidden="true" />}
        items={[
          'React Dashboard',
          'Worker Management',
          'Alert Management',
          'Analytics (24h / 7d)',
          'Map Interface (placeholder GPS)',
        ]}
      />
    </div>
  );
}

interface TelemetryStep {
  num: string;
  label: string;
  note: string;
  highlighted?: boolean;
}

const TELEMETRY_TIERS: { tierLabel: string; steps: TelemetryStep[] }[] = [
  {
    tierLabel: 'STAGE 01 · EDGE COLLECTION & TRANSMISSION',
    steps: [
      { num: '01', label: 'Helmet Sensor Collection', note: 'DHT11 · MPU6050 · LDR · HC-SR04 · SOS' },
      { num: '02', label: 'ESP8266 Firmware Processing', note: 'Arduino C++ sampling' },
      { num: '03', label: 'JSON Telemetry Generation', note: '3-second interval' },
      { num: '04', label: 'HTTP POST /api/data', note: 'Structured REST payload' },
    ],
  },
  {
    tierLabel: 'STAGE 02 · AUTHENTICATION, VALIDATION & PERSISTENCE',
    steps: [
      { num: '05', label: 'Device API Key Authentication', note: 'SHA-256 + timing-safe' },
      { num: '06', label: 'AJV Schema Validation', note: 'Strict JSON schema' },
      { num: '07', label: 'Sensor Data Enrichment', note: 'Heat index & anomaly calc' },
      { num: '08', label: 'MongoDB Persistence', note: 'TTL-indexed telemetry' },
    ],
  },
  {
    tierLabel: 'STAGE 03 · EVALUATION & REAL-TIME DELIVERY',
    steps: [
      {
        num: '09',
        label: 'Safety Rules Evaluation',
        note: 'Thresholds + 5-min dedup',
        highlighted: true,
      },
      { num: '10', label: 'Socket.IO Broadcasting', note: 'Live telemetry & alerts' },
      {
        num: '11',
        label: 'React Dashboard Updates',
        note: 'Charts, modals & audio',
        highlighted: true,
      },
    ],
  },
];

export function SmartHelmetPipelines() {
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
      {/* SECTION 04 — Telemetry Processing Pipeline */}
      <motion.section
        {...reveal(0)}
        aria-labelledby="helmet-telemetry-pipeline-heading"
        className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(236,234,228,0.08)]">
          <h4
            id="helmet-telemetry-pipeline-heading"
            className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
          >
            PIPELINE 01 · TELEMETRY PROCESSING PIPELINE
          </h4>
          <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--smoke)]">
            11-Stage End-to-End Flow
          </span>
        </div>

        <div className="space-y-4">
          {TELEMETRY_TIERS.map((tier, tierIdx) => (
            <div key={tier.tierLabel} className="space-y-2.5">
              <span className="block lp-font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                {tier.tierLabel}
              </span>

              <div className="flex flex-col md:flex-row items-stretch gap-2">
                {tier.steps.map((step, idx) => (
                  <div
                    key={step.num}
                    className="flex flex-col md:flex-row items-stretch md:items-center flex-1 min-w-0 gap-2"
                  >
                    <div
                      className={`flex-1 min-w-0 h-full rounded-md border p-3 flex flex-col justify-between gap-1.5 ${
                        step.highlighted
                          ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)]'
                          : 'border-[rgba(236,234,228,0.12)] bg-[var(--panel)]'
                      }`}
                    >
                      <span className="lp-font-mono text-[10px] text-[var(--acid)]">
                        {step.num}
                      </span>
                      <p className="text-[12.5px] font-semibold text-[var(--bone)] leading-[1.3]">
                        {step.label}
                      </p>
                      <p className="text-[11px] text-[var(--smoke)] leading-[1.35]">{step.note}</p>
                    </div>

                    {idx < tier.steps.length - 1 && (
                      <div
                        className="flex items-center justify-center shrink-0 text-[var(--acid)]/75"
                        aria-hidden="true"
                      >
                        <ArrowRight className="hidden md:block w-3.5 h-3.5" />
                        <ArrowDown className="md:hidden w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {tierIdx < TELEMETRY_TIERS.length - 1 && (
                <div className="flex justify-center pt-1 text-[var(--acid)]/75" aria-hidden="true">
                  <ArrowDown className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.section>

      {/* SECTION 05 — Safety Detection & Alert Workflow */}
      <motion.section
        {...reveal(0.06)}
        aria-labelledby="helmet-safety-workflow-heading"
        className="rounded-md border border-[rgba(236,234,228,0.12)] bg-[rgba(9,9,10,0.72)] p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[rgba(236,234,228,0.08)]">
          <h4
            id="helmet-safety-workflow-heading"
            className="lp-font-mono text-[11.5px] uppercase tracking-[0.09em] text-[var(--acid)]"
          >
            PIPELINE 02 · SAFETY DETECTION &amp; ALERT WORKFLOW
          </h4>
          <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--smoke)]">
            Warning vs Critical Alert Paths
          </span>
        </div>

        <div className="flex flex-col">
          {/* Entry Node */}
          <div className="rounded-md border border-[rgba(236,234,228,0.14)] bg-[var(--panel)] px-4 py-2.5 flex items-center justify-center gap-2.5">
            <Cpu className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
            <span className="text-[13px] font-semibold text-[var(--bone)]">
              Incoming Enriched Telemetry
            </span>
          </div>

          {/* 5-Way Branch Connector */}
          <div className="hidden lg:block w-full h-7" aria-hidden="true">
            <svg viewBox="0 0 500 28" preserveAspectRatio="none" className="w-full h-full">
              <path
                d="M250 0 V13 M50 13 H450 M50 13 V26 M150 13 V26 M250 13 V26 M350 13 V26 M450 13 V26"
                fill="none"
                stroke="var(--acid)"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
              />
              {[50, 150, 250, 350, 450].map((x) => (
                <polygon
                  key={x}
                  points={`${x},28 ${x - 3.5},22 ${x + 3.5},22`}
                  fill="var(--acid)"
                  fillOpacity="0.85"
                />
              ))}
            </svg>
          </div>
          <div className="lg:hidden">
            <VerticalArrow />
          </div>

          {/* 5 Safety Conditions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {[
              {
                label: 'Fall Detection',
                severity: 'CRITICAL',
                icon: <Activity className="w-3.5 h-3.5" aria-hidden="true" />,
                critical: true,
              },
              {
                label: 'SOS Button',
                severity: 'CRITICAL',
                icon: <Siren className="w-3.5 h-3.5" aria-hidden="true" />,
                critical: true,
              },
              {
                label: 'Prolonged Critical Exposure',
                severity: 'CRITICAL',
                icon: <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />,
                critical: true,
              },
              {
                label: 'High Heat Index',
                severity: 'WARNING',
                icon: <Flame className="w-3.5 h-3.5" aria-hidden="true" />,
                critical: false,
              },
              {
                label: 'Low Light Exposure',
                severity: 'WARNING',
                icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" />,
                critical: false,
              },
            ].map((event) => (
              <div
                key={event.label}
                className={`rounded-md border p-3 flex flex-col justify-between gap-2 ${
                  event.critical
                    ? 'border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)]'
                    : 'border-[rgba(236,234,228,0.14)] bg-[var(--panel)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className={`lp-font-mono text-[9.5px] uppercase tracking-[0.08em] ${
                      event.critical ? 'text-[var(--acid)]' : 'text-[var(--smoke)]'
                    }`}
                  >
                    {event.severity}
                  </span>
                  <span className={event.critical ? 'text-[var(--acid)]' : 'text-[var(--smoke)]'}>
                    {event.icon}
                  </span>
                </div>
                <p className="text-[12.5px] font-semibold text-[var(--bone)] leading-[1.3]">
                  {event.label}
                </p>
              </div>
            ))}
          </div>

          <VerticalArrow label="Threshold Evaluation & 5-Minute Deduplication" />

          {/* Differentiated Critical vs Warning Paths */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Critical Alert Path */}
            <div className="rounded-md border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.05)] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--acid)]">
                  CRITICAL ALERT PATH
                </span>
                <BellRing className="w-4 h-4 text-[var(--acid)]" aria-hidden="true" />
              </div>
              <ul className="space-y-1.5 text-[12.5px] text-[var(--bone)]/90">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Stored immediately in MongoDB Alerts collection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Broadcast via Socket.IO critical alert event</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Triggers audible notification &amp; supervisor alert modal</span>
                </li>
              </ul>
            </div>

            {/* Warning Alert Path */}
            <div className="rounded-md border border-[rgba(236,234,228,0.14)] bg-[var(--panel)] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="lp-font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--smoke)]">
                  WARNING ALERT PATH
                </span>
                <AlertTriangle className="w-4 h-4 text-[var(--smoke)]" aria-hidden="true" />
              </div>
              <ul className="space-y-1.5 text-[12.5px] text-[var(--smoke)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Deduplicated within configurable 5-minute window</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Logged to MongoDB &amp; pushed to live dashboard feed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--acid)]">—</span>
                  <span>Non-intrusive banner &amp; exposure trend tracking</span>
                </li>
              </ul>
            </div>
          </div>

          <VerticalArrow />

          {/* Final Supervisor Acknowledgement */}
          <div className="rounded-md border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.06)] px-4 py-3 flex flex-wrap items-center justify-center gap-3 text-center">
            <UserCheck className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
            <span className="text-[13px] font-semibold text-[var(--bone)]">
              Supervisor Acknowledgement &amp; Incident Management
            </span>
            <span className="inline-flex items-center gap-1 lp-font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--acid)]">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Status Synced via Socket.IO</span>
            </span>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
