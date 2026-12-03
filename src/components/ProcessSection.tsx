const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand',
    body: 'Every meaningful solution begins with understanding the problem. I analyze real-world challenges, identify inefficiencies, question existing approaches, and translate business needs into clear technical requirements.',
    tag: 'Problem Solving · Critical Thinking · Requirements Analysis',
  },
  {
    number: '02',
    title: 'Architect',
    body: 'I transform problems into structured, scalable solutions. Before writing code, I define system architecture, database models, workflows, security boundaries, and technical decisions that ensure long-term reliability and maintainability.',
    tag: 'System Design · Software Architecture · Engineering Principles',
  },
  {
    number: '03',
    title: 'Build & Deliver',
    body: 'I leverage AI-powered coding to accelerate development while maintaining ownership of architectural decisions, code quality, and implementation. I continuously review, test, refine, and deploy solutions designed to solve real-world problems.',
    tag: 'AI-Assisted Development · Code Quality · Production Delivery',
  },
];

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="lp-pad pt-[clamp(112px,13vw,200px)] pb-[clamp(64px,7vw,112px)] border-t border-[rgba(236,234,228,0.08)]"
    >
      <div className="lp-kick mb-12">
        <i aria-hidden="true" />
        <b>04</b>
        <span id="process-heading">How I Think and Build</span>
      </div>

      {/* Exact 3-column .steps cards matching Leandro Puca */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PROCESS_STEPS.map((step) => (
          <article
            key={step.number}
            className="bg-[var(--panel)] p-7 md:p-8 md:min-h-[420px] flex flex-col border border-[rgba(236,234,228,0.06)]"
          >
            <span className="lp-font-d font-black text-[76px] md:text-[96px] leading-[0.8] text-[var(--acid)]">
              {step.number}
            </span>
            <h3 className="lp-font-d font-extrabold uppercase text-[38px] md:text-[44px] leading-[0.9] text-[var(--bone)] mt-auto pt-12 md:pt-16 mb-4">
              {step.title}
            </h3>
            <p className="text-[15px] leading-[1.58] text-[var(--smoke)]">{step.body}</p>
            <span className="mt-5 text-[13px] text-[var(--bone)] tracking-[0.02em]">
              {step.tag}
            </span>
          </article>
        ))}
      </div>

      {/* Exact 12-column .manifesto statement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-[clamp(72px,8vw,132px)] items-end">
        <h3 className="lg:col-span-8 lp-disp text-[clamp(36px,10.5vw,48px)] sm:text-[clamp(44px,6.6vw,104px)] text-[var(--bone)] break-words">
          Where most students stop at prototypes, I ship{' '}
          <em className="not-italic text-[var(--acid)]">production systems.</em>
        </h3>
        <p className="lg:col-span-4 text-[15.5px] leading-[1.6] text-[var(--smoke)]">
          Concrete proof: TEDDY Mobile&apos;s retail ERP and ClearFix Mobile&apos;s cloud POS
          replaced paper workflows in Kurunegala and run live every day across 7 staff —
          automating billing, IMEI stock audits, cash reconciliation, and FIFO credit repayments
          while freeing 3 employees for sales and customer service.
        </p>
      </div>
    </section>
  );
}
