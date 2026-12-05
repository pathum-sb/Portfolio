import { ArrowDown, ArrowRight, CheckCircle2, Lock, RotateCcw, Shield } from 'lucide-react';
import type { FeatureSchematicId } from '../../data/caseStudies';

interface WorkflowSchematicProps {
  schematicId: FeatureSchematicId;
  captionOverride?: string;
  hideCaption?: boolean;
  codeOverride?: string;
}

function SchematicShell({
  code,
  title,
  subtitle,
  hideCaption = false,
  children,
}: {
  code: string;
  title: string;
  subtitle: string;
  hideCaption?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className="cs-frame bg-[var(--panel)] border border-[rgba(236,234,228,0.1)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[rgba(236,234,228,0.08)] bg-[rgba(9,9,10,0.55)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2 h-2 bg-[var(--acid)] shrink-0" aria-hidden="true" />
          <span className="lp-font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--acid)] shrink-0">
            {code}
          </span>
          <span className="text-[12.5px] font-medium text-[var(--bone)] truncate">
            {title}
          </span>
        </div>
        <span className="lp-font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--smoke)]">
          System Workflow Diagram
        </span>
      </div>

      <div className="p-5 sm:p-6 lg:p-7 bg-[var(--bg)]/60">{children}</div>

      {!hideCaption && subtitle && (
        <figcaption className="px-4 sm:px-5 py-3 border-t border-[rgba(236,234,228,0.08)] text-[12.5px] leading-[1.5] text-[var(--smoke)]">
          {subtitle}
        </figcaption>
      )}
    </figure>
  );
}

function StepNode({
  step,
  label,
  detail,
  highlight = false,
}: {
  step: string;
  label: string;
  detail: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-3.5 border ${
        highlight
          ? 'border-[var(--acid)]/60 bg-[rgba(212,255,63,0.05)]'
          : 'border-[rgba(236,234,228,0.1)] bg-[var(--panel)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="lp-font-mono text-[11px] text-[var(--acid)]">{step}</span>
      </div>
      <p className="text-[13.5px] font-semibold text-[var(--bone)] leading-[1.25]">{label}</p>
      <p className="mt-1 text-[12px] text-[var(--smoke)] leading-[1.4]">{detail}</p>
    </div>
  );
}

export function WorkflowSchematic({
  schematicId,
  captionOverride,
  hideCaption = false,
  codeOverride,
}: WorkflowSchematicProps) {
  switch (schematicId) {
    case 'teddy-pos-billing':
      return (
        <SchematicShell
          code="FLOW // 01"
          title="Multi-Item POS & Ledger Sync"
          subtitle="Verified billing pipeline connecting split payments, trade-in deductions, PDF invoicing, inventory deduction, and ledger posting."
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StepNode
                step="STEP 01"
                label="Multi-Item Cart"
                detail="Phones, accessories, discounts & trade-in deductions"
              />
              <StepNode
                step="STEP 02"
                label="Split Payments"
                detail="Cash, Bank, Card, KOKO, Mintpay & Customer Credit"
                highlight
              />
              <StepNode
                step="STEP 03"
                label="PDF Invoice"
                detail="Automated invoice generated via jsPDF & pdf-lib"
              />
            </div>

            <div className="flex justify-center py-0.5 text-[var(--acid)]" aria-hidden="true">
              <ArrowDown className="w-4 h-4" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)]">
                <span className="lp-font-mono text-[11px] text-[var(--smoke)] uppercase">
                  Inventory Sync
                </span>
                <p className="mt-1 text-[13px] text-[var(--bone)]">
                  IMEI stock updated to sold status
                </p>
              </div>
              <div className="p-3 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)]">
                <span className="lp-font-mono text-[11px] text-[var(--smoke)] uppercase">
                  Sold-Stock History
                </span>
                <p className="mt-1 text-[13px] text-[var(--bone)]">
                  Linked to customer & warranty record
                </p>
              </div>
              <div className="p-3 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)]">
                <span className="lp-font-mono text-[11px] text-[var(--smoke)] uppercase">
                  Financial Ledger
                </span>
                <p className="mt-1 text-[13px] text-[var(--bone)]">
                  Grouped cash, bank & credit postings
                </p>
              </div>
            </div>
          </div>
        </SchematicShell>
      );

    case 'teddy-imei-lifecycle':
      return (
        <SchematicShell
          code="FLOW // 02"
          title="IMEI-Serialized Device Lifecycle & Stock Audit"
          subtitle="Every mobile device carries a unique IMEI identity tracked from stock entry through shop issuance, repairs, sales, warranty, and QR/barcode auditing."
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { idx: '01', name: 'Inventory Entry', sub: 'Unique IMEI registered' },
                { idx: '02', name: 'Shop Issuance', sub: 'Tracked counter handoff' },
                { idx: '03', name: 'Repairs / Exchange', sub: 'Status & cost attached' },
                { idx: '04', name: 'POS Sale', sub: 'Bound to invoice record' },
                { idx: '05', name: 'Warranty Claim', sub: 'Post-sale traceability' },
                { idx: '06', name: 'QR / Barcode Audit', sub: 'PDF discrepancy report', accent: true },
              ].map((stage) => (
                <div
                  key={stage.idx}
                  className={`p-3 border ${
                    stage.accent
                      ? 'border-[var(--acid)]/60 bg-[rgba(212,255,63,0.05)]'
                      : 'border-[rgba(236,234,228,0.1)] bg-[var(--panel)]'
                  }`}
                >
                  <span className="lp-font-mono text-[11px] text-[var(--acid)]">{stage.idx}</span>
                  <p className="mt-1 text-[13px] font-semibold text-[var(--bone)]">{stage.name}</p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--smoke)]">{stage.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </SchematicShell>
      );

    case 'teddy-financial-engine':
      return (
        <SchematicShell
          code="FLOW // 03"
          title="Business-Day Financial Ledger & Profit Engine"
          subtitle="PostgreSQL ledger processing daily cash/bank movements, supplier settlements, expenses, receivables, balance checks, and partner profit-sharing."
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StepNode
                step="LEDGER"
                label="Business-Day PostgreSQL Ledger"
                detail="Cash & bank transactions, supplier settlements, expenses & third-party receivables"
              />
              <StepNode
                step="ENGINE"
                label="Profit & Reconciliation Engine"
                detail="Phone & accessory sales, expense balances & predefined partner profit-sharing rules"
                highlight
              />
            </div>

            <div className="flex justify-center py-0.5 text-[var(--acid)]" aria-hidden="true">
              <ArrowDown className="w-4 h-4" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
              {[
                'Grouped Entries',
                'Balance Validation',
                'Reversals',
                'Supplier Payables',
                'Partner Split',
              ].map((outcome) => (
                <div
                  key={outcome}
                  className="px-2.5 py-2.5 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)] text-[12px] font-medium text-[var(--bone)]"
                >
                  {outcome}
                </div>
              ))}
            </div>
          </div>
        </SchematicShell>
      );

    case 'teddy-warranty-chain':
      return (
        <SchematicShell
          code="FLOW // 04"
          title="Post-Sale Warranty & Settlement Chain"
          subtitle="Warranty claims resolve directly against original sales and serialized IMEI records across repairs, replacements, exchanges, supplier credits, and settlements."
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StepNode
                step="ORIGIN"
                label="Original Sale + IMEI Device"
                detail="Verified purchase date, supplier source & sale invoice"
              />
              <StepNode
                step="CLAIM"
                label="Warranty Case Opened"
                detail="Linked directly to the serialized device history"
                highlight
              />
            </div>

            <div className="flex justify-center py-0.5 text-[var(--acid)]" aria-hidden="true">
              <ArrowDown className="w-4 h-4" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
              {[
                'Warranty Repair',
                'Replacement',
                'Exchange',
                'Supplier Credit',
                'Customer Settlement',
              ].map((outcome) => (
                <div
                  key={outcome}
                  className="px-2.5 py-2.5 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)] text-[12px] font-medium text-[var(--bone)]"
                >
                  {outcome}
                </div>
              ))}
            </div>
          </div>
        </SchematicShell>
      );

    case 'teddy-qr-attendance':
      return (
        <SchematicShell
          code="FLOW // 05"
          title="Cross-Platform Rotating-QR Attendance Bridge"
          subtitle="Standalone C# (.NET) desktop token generator paired with a browser-based mobile scanner and PostgreSQL RPC—no native mobile app install required."
        >
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
            <StepNode
              step="DESKTOP"
              label="C# (.NET) Kiosk"
              detail="Generates rotating time-bound QR tokens on shop display"
            />
            <ArrowRight
              className="hidden sm:block w-4 h-4 text-[var(--acid)] shrink-0"
              aria-hidden="true"
            />
            <StepNode
              step="MOBILE WEB"
              label="Browser QR Scanner"
              detail="Staff scan directly from phone browser—no native app"
              highlight
            />
            <ArrowRight
              className="hidden sm:block w-4 h-4 text-[var(--acid)] shrink-0"
              aria-hidden="true"
            />
            <StepNode
              step="DATABASE"
              label="PostgreSQL RPC"
              detail="Validates token and records verified attendance event"
            />
          </div>
        </SchematicShell>
      );

    case 'clearfix-hero-overview':
      return (
        <SchematicShell
          code="SYSTEM // OVERVIEW"
          title="ClearFix Mobile — Unified Repair & Financial Operations Platform"
          subtitle="Architectural overview of verified ClearFix Mobile modules. Confidential client UI screenshots are withheld; real screenshot slots are supported in config."
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
              {[
                { n: '01', label: 'Device Repairs', sub: 'Job tracking & status' },
                { n: '02', label: 'Quotations', sub: 'Estimates & conversions' },
                { n: '03', label: 'Spare Parts', sub: 'Inventory control' },
                { n: '04', label: 'POS Billing', sub: 'Invoicing & receipts' },
                { n: '05', label: 'Customer Credit', sub: 'FIFO repayments', accent: true },
              ].map((mod) => (
                <div
                  key={mod.n}
                  className={`p-3.5 border ${
                    mod.accent
                      ? 'border-[var(--acid)]/60 bg-[rgba(212,255,63,0.05)]'
                      : 'border-[rgba(236,234,228,0.1)] bg-[var(--panel)]'
                  }`}
                >
                  <span className="lp-font-mono text-[11px] text-[var(--acid)]">{mod.n}</span>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-[var(--bone)]">
                    {mod.label}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-[var(--smoke)]">{mod.sub}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center py-0.5 text-[var(--acid)]" aria-hidden="true">
              <ArrowDown className="w-4 h-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] flex items-start gap-3">
                <Shield className="w-4 h-4 text-[var(--acid)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-semibold text-[var(--bone)]">
                    Supabase Auth · RLS · RBAC
                  </p>
                  <p className="text-[11.5px] text-[var(--smoke)] mt-0.5">
                    Role-isolated cashier and administrative access
                  </p>
                </div>
              </div>
              <div className="p-3.5 border border-[var(--acid)]/45 bg-[rgba(212,255,63,0.04)] flex items-start gap-3">
                <CheckCircle2
                  className="w-4 h-4 text-[var(--acid)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-semibold text-[var(--bone)]">
                    PL/pgSQL & Deno Edge Functions
                  </p>
                  <p className="text-[11.5px] text-[var(--smoke)] mt-0.5">
                    Server-side atomic transactions & FIFO allocation
                  </p>
                </div>
              </div>
              <div className="p-3.5 border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] flex items-start gap-3">
                <Lock className="w-4 h-4 text-[var(--acid)] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-semibold text-[var(--bone)]">
                    Financial Audit Logging
                  </p>
                  <p className="text-[11.5px] text-[var(--smoke)] mt-0.5">
                    Traceable transaction accountability across staff
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SchematicShell>
      );

    case 'clearfix-repair-flow':
      return (
        <SchematicShell
          code="FLOW // 01"
          title="Unified Device Repair Lifecycle"
          subtitle="Connects repair intake, customer quotations, spare parts allocation, and final billing inside one operational flow."
        >
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <StepNode step="01" label="Repair Record" detail="Device fault & intake logged" />
            <StepNode step="02" label="Quotation" detail="Customer approval tracked" />
            <StepNode step="03" label="Spare Parts" detail="Parts assigned from stock" />
            <StepNode step="04" label="Billing" detail="Settled or booked to credit" highlight />
          </div>
        </SchematicShell>
      );

    case 'clearfix-billing-inventory':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 02'}
          title="Quotation-to-Billing & Spare Parts Sync"
          subtitle={
            captionOverride ??
            'Quotations and repair jobs connect directly to billing and spare parts inventory so stock and charges stay synchronized.'
          }
          hideCaption={hideCaption}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StepNode
              step="QUOTATION"
              label="Repair Estimate"
              detail="Line items for labour and replacement parts"
            />
            <StepNode
              step="INVENTORY"
              label="Spare Parts Stock"
              detail="Parts tracked alongside repair transactions"
              highlight
            />
            <StepNode
              step="INVOICE"
              label="Unified Billing"
              detail="Converts directly into customer invoice & ledger"
            />
          </div>
        </SchematicShell>
      );

    case 'clearfix-fifo-repayment':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 03'}
          title="Automated FIFO Supplier Repayment Engine"
          subtitle={
            captionOverride ??
            'PostgreSQL stored procedures and Deno Edge Functions allocate partial supplier payments made by the shop automatically to the oldest outstanding supplier debts first.'
          }
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="p-3.5 border border-[var(--acid)]/55 bg-[rgba(212,255,63,0.05)] flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="lp-font-mono text-[11px] uppercase text-[var(--acid)]">
                  Outgoing Supplier Payment
                </span>
                <p className="text-[13.5px] font-semibold text-[var(--bone)]">
                  PL/pgSQL FIFO Allocator · Server-Side Execution
                </p>
              </div>
              <span className="lp-font-mono text-[11px] px-2.5 py-1 border border-[var(--acid)]/40 text-[var(--acid)]">
                ORDER BY created_at ASC
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-3 border border-[var(--acid)]/45 bg-[var(--panel)]">
                <div className="flex items-center justify-between text-[11px] lp-font-mono">
                  <span className="text-[var(--smoke)]">DEBT #1 (OLDEST)</span>
                  <span className="text-[var(--acid)]">SETTLED</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-[var(--dim)]">
                  <div className="h-full w-full bg-[var(--acid)]" />
                </div>
                <p className="mt-2 text-[11.5px] text-[var(--smoke)]">Cleared completely first</p>
              </div>

              <div className="p-3 border border-[rgba(236,234,228,0.14)] bg-[var(--panel)]">
                <div className="flex items-center justify-between text-[11px] lp-font-mono">
                  <span className="text-[var(--smoke)]">DEBT #2</span>
                  <span className="text-[var(--bone)]">PARTIAL</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-[var(--dim)]">
                  <div className="h-full w-3/5 bg-[var(--bone)]" />
                </div>
                <p className="mt-2 text-[11.5px] text-[var(--smoke)]">Receives remaining balance</p>
              </div>

              <div className="p-3 border border-[rgba(236,234,228,0.08)] bg-[var(--panel)]">
                <div className="flex items-center justify-between text-[11px] lp-font-mono">
                  <span className="text-[var(--smoke)]">DEBT #3 (NEWEST)</span>
                  <span className="text-[var(--smoke)]">OPEN</span>
                </div>
                <div className="mt-2 h-1.5 w-full bg-[var(--dim)]" />
                <p className="mt-2 text-[11.5px] text-[var(--smoke)]">Queued for next payment</p>
              </div>
            </div>
          </div>
        </SchematicShell>
      );

    case 'clearfix-atomic-transactions':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 04'}
          title="Atomic PL/pgSQL Transaction Boundary"
          subtitle={
            captionOverride ??
            'All interconnected financial updates execute server-side in a single database transaction—either every step commits or the entire operation rolls back.'
          }
          hideCaption={hideCaption}
        >
          <div className="space-y-3">
            <div className="p-3.5 border border-[rgba(236,234,228,0.12)] bg-[var(--panel)]">
              <span className="lp-font-mono text-[11px] text-[var(--acid)]">
                BEGIN TRANSACTION (PL/pgSQL)
              </span>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[12px] text-[var(--bone)]">
                <div className="px-2.5 py-2 border border-[rgba(236,234,228,0.08)] bg-[var(--bg)]">
                  1. Update Credit & Ledger
                </div>
                <div className="px-2.5 py-2 border border-[rgba(236,234,228,0.08)] bg-[var(--bg)]">
                  2. Sync Stock & Invoice
                </div>
                <div className="px-2.5 py-2 border border-[rgba(236,234,228,0.08)] bg-[var(--bg)]">
                  3. Append Audit Record
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 border border-[var(--acid)]/50 bg-[rgba(212,255,63,0.05)] flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[var(--acid)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="lp-font-mono text-[11px] text-[var(--acid)]">ALL VALID → COMMIT</p>
                  <p className="text-[12px] text-[var(--bone)]">
                    Consistent financial state persisted atomically
                  </p>
                </div>
              </div>
              <div className="p-3 border border-[rgba(236,234,228,0.12)] bg-[var(--panel)] flex items-center gap-2.5">
                <RotateCcw className="w-4 h-4 text-[var(--smoke)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="lp-font-mono text-[11px] text-[var(--smoke)]">ANY ERROR → ROLLBACK</p>
                  <p className="text-[12px] text-[var(--smoke)]">
                    Zero partial writes or orphaned ledger rows
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SchematicShell>
      );

    case 'clearfix-security-audit':
      return (
        <SchematicShell
          code="FLOW // 05"
          title="RBAC, Row-Level Security & Audit Accountability"
          subtitle="Separates cashier operational workflows from administrative functions at both the authorization and PostgreSQL policy layers with financial audit logging."
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <StepNode
              step="AUTH"
              label="Supabase Auth + RBAC"
              detail="Separates cashier responsibilities from admin functions"
            />
            <StepNode
              step="POLICY"
              label="PostgreSQL RLS"
              detail="Enforces row-level data boundaries directly in database"
              highlight
            />
            <StepNode
              step="TRACE"
              label="Financial Audit Log"
              detail="Records accountable history of sensitive financial actions"
            />
          </div>
        </SchematicShell>
      );

    case 'coco-hybrid-diagnosis':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 01'}
          title="Hybrid Leaf Diagnosis & Category Scoring"
          subtitle=""
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <StepNode
                step="PATH A · LEAF IMAGES"
                label="Azure Custom Vision (60%)"
                detail="Classifies leaf photos & outputs disease probabilities"
                highlight
              />
              <StepNode
                step="PATH A · QUESTIONNAIRE"
                label="Normalized Symptom Score (40%)"
                detail="Weighted symptom evidence refines leaf predictions"
              />
            </div>

            <div className="p-3 border border-[var(--acid)]/45 bg-[rgba(212,255,63,0.04)] text-center">
              <span className="lp-font-mono text-[11.5px] text-[var(--acid)]">
                Final Leaf Score = 60% Image Probability + 40% Normalized Symptom Score
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              {[
                { name: 'Leaf', sub: 'Vision + Symptoms' },
                { name: 'Stem & Trunk', sub: 'Symptom Engine' },
                { name: 'Bud & Crown', sub: 'Symptom Engine' },
                { name: 'Fruit & Nut', sub: 'Symptom Engine' },
              ].map((cat) => (
                <div
                  key={cat.name}
                  className="p-2.5 border border-[rgba(236,234,228,0.1)] bg-[var(--panel)]"
                >
                  <p className="text-[12.5px] font-semibold text-[var(--bone)]">{cat.name}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--smoke)]">{cat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </SchematicShell>
      );

    case 'coco-rag-pipeline':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 02'}
          title="CRI Knowledge Retrieval & Grounded Inference"
          subtitle=""
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StepNode
                step="INGESTION"
                label="11 CRI Documents"
                detail="Chunked & embedded into 768-d vectors via Gemini"
              />
              <StepNode
                step="RETRIEVAL"
                label="pgvector + Re-Ranking"
                detail="Cosine similarity search + title/category boost + keyword fallback"
                highlight
              />
              <StepNode
                step="GENERATION"
                label="Groq · llama-3.3-70b"
                detail="Grounded answer + source article link or officer fallback"
              />
            </div>
          </div>
        </SchematicShell>
      );

    case 'coco-officer-verification':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 03'}
          title="Human-in-the-Loop Officer Verification"
          subtitle=""
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StepNode
                step="01 · SUBMISSION"
                label="Pending Report"
                detail="Stores diagnostic predictions, symptoms, confidence & farm info"
              />
              <StepNode
                step="02 · OFFICER REVIEW"
                label="Regional Inspection"
                detail="Officer inspects evidence, confidence & adds review comments"
                highlight
              />
              <StepNode
                step="03 · DECISION"
                label="Verify or Reject"
                detail="Updates report state & governs alert lifecycle"
              />
            </div>
          </div>
        </SchematicShell>
      );

    case 'coco-geo-alerts':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 04'}
          title="Geographic Heatmap & Proximity Alerting"
          subtitle=""
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StepNode
                step="MAP"
                label="Leaflet Disease Heatmap"
                detail="Filter by disease, district, date range & risk weight"
              />
              <StepNode
                step="PROXIMITY"
                label="Haversine Distance"
                detail="Matches farms within configurable geographic radius"
                highlight
              />
              <StepNode
                step="ALERTS"
                label="AI-Suspected vs Verified"
                detail="Distinguishes report status; removes alerts if rejected"
              />
            </div>
          </div>
        </SchematicShell>
      );

    case 'coco-rbac-weather':
      return (
        <SchematicShell
          code={codeOverride ?? 'FLOW // 05'}
          title="Role-Based Access & Farm Weather Context"
          subtitle=""
          hideCaption={hideCaption}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <StepNode
                step="AUTH & RBAC"
                label="JWT + bcrypt + Zod"
                detail="Farm-scoped farmer access & region-scoped officer reviews"
                highlight
              />
              <StepNode
                step="DASHBOARDS"
                label="Farmer · Officer · Admin"
                detail="Three role-separated experiences on one shared REST API"
              />
              <StepNode
                step="WEATHER"
                label="OpenWeatherMap"
                detail="Location-based current conditions, forecasts & farming tips"
              />
            </div>
          </div>
        </SchematicShell>
      );
  }
}
