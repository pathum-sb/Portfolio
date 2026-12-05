export interface CaseStudyImage {
  src: string;
  alt: string;
  caption: string;
  label?: string;
  aspectRatio?: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  context?: string;
}

export interface CaseStudyMetaItem {
  label: string;
  value: string;
}

export type FeatureSchematicId =
  | 'teddy-pos-billing'
  | 'teddy-imei-lifecycle'
  | 'teddy-financial-engine'
  | 'teddy-warranty-chain'
  | 'teddy-qr-attendance'
  | 'clearfix-hero-overview'
  | 'clearfix-repair-flow'
  | 'clearfix-billing-inventory'
  | 'clearfix-fifo-repayment'
  | 'clearfix-atomic-transactions'
  | 'clearfix-security-audit'
  | 'coco-hybrid-diagnosis'
  | 'coco-rag-pipeline'
  | 'coco-officer-verification'
  | 'coco-geo-alerts'
  | 'coco-rbac-weather';

export interface CaseStudyTitledItem {
  title: string;
  description: string;
}

export interface CaseStudyFeature {
  index: string;
  title: string;
  subheading?: string;
  problemLabel: string;
  solutionLabel: string;
  benefitLabel: string;
  hideProblemSolutionBenefit?: boolean;
  paragraphs: string[];
  implementedHeading?: string;
  implementedItems?: (
    | string
    | { text: string; subItems?: { label?: string; text: string }[] }
  )[];
  workflowTitle?: string;
  workflowSteps?: CaseStudyTitledItem[];
  workflowResult?: string;
  engineeringOutcome?: string;
  screenshot?: CaseStudyImage;
  showSchematicWithScreenshot?: boolean;
  schematicCaption?: string;
  hideSchematicCaption?: boolean;
  schematicId: FeatureSchematicId;
}

export interface ArchitectureLayer {
  id: string;
  title: string;
  badge: string;
  items: string[];
}

export interface TechStackCategory {
  category: string;
  items: string[];
}

export interface CaseStudyLink {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
}

export interface CaseStudyRoleSummary {
  role: string;
  capabilities: string[];
}

export interface EngineeringCaseStudy {
  slug: 'teddy-mobile' | 'clearfix-mobile' | 'coco-care' | 'altera' | 'smart-helmet';
  portfolioProjectId: string;
  index: string;
  sectionOrder?: 'solution-first' | 'architecture-first';
  sectionTitles?: {
    deliverables?: string;
    architecture?: string;
    finalThoughts?: string;
  };
  seoTitle: string;
  seoDescription: string;
  disclaimer: string;
  hero: {
    category: string;
    title: string;
    tagline: string;
    description: string;
    secondaryDescription?: string;
    scrollCueText?: string;
    meta: CaseStudyMetaItem[];
    links?: CaseStudyLink[];
    screenshot?: CaseStudyImage;
    screenshots?: CaseStudyImage[];
    schematicId?: FeatureSchematicId;
  };
  overview: {
    subheading?: string;
    paragraphs: string[];
    roles?: CaseStudyRoleSummary[];
    deliverables?: string[];
    closingParagraph?: string;
    metricsHeading?: string;
    metrics: CaseStudyMetric[];
  };
  challengeAndOutcome?: {
    challengeHeading: string;
    challengeParagraphs: string[];
    outcomeHeading: string;
    outcomeSubheading?: string;
    outcomeParagraphs: string[];
  };
  challenge: {
    subheading: string;
    introParagraphs: string[];
    bottlenecks: (string | CaseStudyTitledItem)[];
    closingHeading?: string;
    closingParagraph: string;
    closingParagraphs?: string[];
  };
  approach: {
    subheading: string;
    paragraphs: string[];
    principlesHeading?: string;
    principles?: CaseStudyTitledItem[];
    closingParagraph?: string;
  };
  solutionIntro?: {
    subheading: string;
    description: string;
  };
  features: CaseStudyFeature[];
  technicalDetails?: {
    title: string;
    description?: string;
    items?: { label: string; text: string }[];
  }[];
  architecture: {
    variant: 'teddy' | 'clearfix' | 'coco-care' | 'altera' | 'smart-helmet';
    subheading?: string;
    summary: string;
    summaryParagraphs?: string[];
    layers: ArchitectureLayer[];
    relationships: string[];
    objective?: string;
  };
  contributions?: {
    subheading: string;
    intro: string;
    items: CaseStudyTitledItem[];
  };
  highlightsSubheading?: string;
  highlights: (string | CaseStudyTitledItem)[];
  impact: {
    subheading: string;
    paragraphs: string[];
    metricsHeading?: string;
    metrics: CaseStudyMetric[];
    outcomesHeading?: string;
    outcomes: string[];
    resultHeading?: string;
    resultParagraph?: string;
  };
  techStackSubheading?: string;
  techStack: TechStackCategory[];
  finalThoughts?: {
    subheading: string;
    paragraphs: string[];
    bulletPoints?: string[];
    learningsHeading?: string;
    learnings?: string[];
    statementHeading?: string;
    statementParagraphs?: string[];
    links?: CaseStudyLink[];
  };
  recognition?: {
    title: string;
    event: string;
    team: string;
  };
  engineeringChallenges?: {
    title: string;
    challenge: string;
    solution: string;
  }[];
  fullCaseStudyCta: {
    heading: string;
    description: string;
    buttonLabel: string;
    /** Populate with a valid https:// Medium article URL to display Section 10 CTA. */
    mediumArticleUrl: string;
  };
}

export const CASE_STUDIES: EngineeringCaseStudy[] = [
  {
    slug: 'teddy-mobile',
    portfolioProjectId: 'teddy-mobile-erp',
    index: '01',
    sectionOrder: 'solution-first',
    sectionTitles: {
      deliverables: 'Deliverables',
      architecture: 'Security and deployment',
    },
    seoTitle: 'TEDDY Mobile — Retail ERP Case Study | Pathum Sanjaya Bandara',
    seoDescription:
      'A custom-built retail ERP connecting point-of-sale operations, IMEI-based inventory, financial management, warranty workflows and workforce attendance for a mobile phone retailer.',
    disclaimer:
      'Privately commissioned production system. All details and screenshots in this case study are shared with the client’s approval and full consent; source code and operational credentials remain confidential.',
    hero: {
      category: 'Retail ERP & Business Process Automation',
      title: 'TEDDY Mobile',
      tagline:
        'A custom-built retail ERP connecting point-of-sale operations, IMEI-based inventory, financial management, warranty workflows and workforce attendance for a mobile phone retailer.',
      description: '',
      meta: [
        { label: 'Role', value: 'Freelance Full-Stack Developer' },
        { label: 'Category', value: 'Retail ERP & Business Process Automation' },
        { label: 'Timeline', value: 'March 2026 – Present' },
        { label: 'Location', value: 'Kurunegala, Sri Lanka' },
      ],
      screenshots: [
        {
          src: '/assets/projects/teddy-mobile/dashboard.png',
          label: '01 · Main Dashboard',
          alt: 'TEDDY Mobile Retail ERP main dashboard showing operations and administration modules',
          caption: '',
        },
        {
          src: '/assets/projects/teddy-mobile/pos-billing.png',
          label: '02 · POS Billing',
          alt: 'TEDDY Mobile POS Billing screen showing bill types, customer details, and sold phones',
          caption: '',
        },
        {
          src: '/assets/projects/teddy-mobile/reports-overview.png',
          label: '03 · Reports & Profit Trend',
          alt: 'TEDDY Mobile Reports Overview screen showing bills, profit reports, closed ledger days, and daily profit trend chart',
          caption: '',
        },
      ],
    },
    overview: {
      subheading: 'From individual retail operations to an integrated business system.',
      paragraphs: [
        'TEDDY Mobile is a custom-built retail ERP designed to manage the complete operational lifecycle of a mobile phone retailer. It brings together multi-item sales, IMEI-based inventory, financial accounting, supplier settlements, warranty management and stock auditing within one platform.',
        'Rather than operating as isolated modules, these workflows share connected business records. A completed sale updates inventory, generates financial entries and maintains device and customer history for future warranty operations. The platform also includes a separate .NET-based QR attendance application integrated with the same backend infrastructure.',
      ],
      metrics: [],
    },
    challengeAndOutcome: {
      challengeHeading: '',
      challengeParagraphs: [
        'TEDDY Mobile relied on manual records and disconnected processes to manage sales, individual device inventory, financial transactions, supplier settlements, warranties and employee attendance. Maintaining accurate records across these operations required repetitive administrative work and complicated daily reconciliation.',
      ],
      outcomeHeading: 'The Outcome',
      outcomeParagraphs: [
        'I independently designed and developed an integrated retail ERP connecting these operations through a centralised PostgreSQL backend. The platform automates billing, inventory updates, financial calculations, stock auditing and warranty tracking, alongside a separate QR-based employee attendance application.',
      ],
    },
    challenge: {
      subheading: '',
      introParagraphs: [],
      bottlenecks: [],
      closingParagraph: '',
      closingParagraphs: [],
    },
    approach: {
      subheading: '',
      paragraphs: [],
    },
    solutionIntro: {
      subheading: 'Deliverables and technical details.',
      description: '',
    },
    features: [
      {
        index: '01',
        title: 'Multi-item POS with split payments and automated invoicing',
        subheading: 'Point-of-sale operations connected to inventory and billing.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [
          'The POS supports mobile phones, accessories, discounts, trade-in deductions, customer credit and split payments across cash, bank, cards, KOKO and Mintpay. Completed sales generate PDF invoices, update IMEI inventory and maintain customer and warranty references.',
        ],
        screenshot: {
          src: '/assets/projects/teddy-mobile/pos-billing.png',
          alt: 'TEDDY Mobile POS Billing interface showing bill types, customer details, and sold phones',
          caption: '',
        },
        showSchematicWithScreenshot: true,
        schematicId: 'teddy-pos-billing',
      },
      {
        index: '02',
        title: 'IMEI-based inventory and QR/barcode stock auditing',
        subheading: 'Serialized device tracking and physical stock verification.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [
          'The serialized inventory system tracks individual handsets through stock entry, shop issuance, repairs, exchanges and sales. QR/barcode auditing enables physical stock verification and PDF discrepancy reporting.',
        ],
        schematicId: 'teddy-imei-lifecycle',
      },
      {
        index: '03',
        title: 'Business-day financial ledger and automated profit calculations',
        subheading: 'Financial management and automation.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [
          'A PostgreSQL-based business-day ledger manages cash and bank transactions, expenses, supplier settlements and third-party receivables. Automated calculations handle phone and accessory profits, outstanding expenses and predefined partner profit-sharing rules.',
          'Grouped ledger postings, balance validation and controlled reversals support financial consistency.',
        ],
        screenshot: {
          src: '/assets/projects/teddy-mobile/reports-overview.png',
          alt: 'TEDDY Mobile Financial Reporting overview with Chart.js daily profit trend chart',
          caption: '',
        },
        showSchematicWithScreenshot: true,
        schematicId: 'teddy-financial-engine',
      },
      {
        index: '04',
        title: 'Warranty, after-sales and settlement management',
        subheading: 'Warranty and after-sales operations.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [
          'Warranty claims are connected to original sales invoices and individual IMEI records. The system supports repairs, replacements, exchanges, supplier credits and customer settlements while maintaining device history.',
        ],
        schematicId: 'teddy-warranty-chain',
      },
      {
        index: '05',
        title: 'Rotating-QR employee attendance with a .NET desktop application',
        subheading: 'Workforce attendance architecture.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [
          'A separate C# (.NET) desktop application generates rotating, time-bound QR tokens. Employees scan them through a mobile web application, which submits tokens to a PostgreSQL RPC function for validation and attendance recording.',
        ],
        schematicId: 'teddy-qr-attendance',
      },
    ],
    architecture: {
      variant: 'teddy',
      subheading: 'Security and deployment.',
      summary:
        'The platform uses Supabase Auth, PostgreSQL Row-Level Security (RLS), Role-Based Access Control (RBAC) and Deno Edge Functions for privileged administrative operations.',
      summaryParagraphs: [
        'The platform uses Supabase Auth, PostgreSQL Row-Level Security (RLS), Role-Based Access Control (RBAC) and Deno Edge Functions for privileged administrative operations.',
        'The React frontend is deployed through Vercel, with Supabase providing the backend infrastructure.',
      ],
      layers: [
        {
          id: 'frontend',
          title: 'Frontend',
          badge: 'Vercel Deployment',
          items: ['React 18', 'JavaScript', 'Vite', 'React Router', 'Vanilla CSS'],
        },
        {
          id: 'backend',
          title: 'Backend',
          badge: 'Supabase Infrastructure',
          items: ['Supabase', 'PostgreSQL', 'Supabase Auth', 'Deno Edge Functions'],
        },
        {
          id: 'attendance',
          title: 'Attendance System',
          badge: 'Cross-Platform QR Bridge',
          items: [
            'C# (.NET) desktop QR generator',
            'Mobile web QR scanner',
            'PostgreSQL attendance RPC',
          ],
        },
        {
          id: 'infrastructure',
          title: 'Infrastructure',
          badge: 'Production Hosting',
          items: ['Vercel frontend deployment', 'Supabase backend infrastructure'],
        },
      ],
      relationships: [],
    },
    highlights: [],
    impact: {
      subheading: '',
      paragraphs: [],
      metrics: [],
      outcomes: [],
    },
    techStackSubheading: 'Technologies used to build and deploy the platform.',
    techStack: [
      {
        category: 'Frontend',
        items: ['React 18', 'JavaScript', 'Vite', 'React Router', 'Vanilla CSS'],
      },
      {
        category: 'Backend & Database',
        items: ['Supabase', 'PostgreSQL', 'Deno Edge Functions'],
      },
      {
        category: 'Authentication & Security',
        items: ['Supabase Auth', 'Row-Level Security'],
      },
      {
        category: 'Desktop Application',
        items: ['C# (.NET)'],
      },
      {
        category: 'Reporting & Documents',
        items: ['Chart.js', 'jsPDF', 'pdf-lib'],
      },
      {
        category: 'Testing & Deployment',
        items: ['Jest', 'Vercel'],
      },
    ],
    finalThoughts: {
      subheading:
        'TEDDY Mobile demonstrates how understanding real business workflows can lead to more effective software architecture.',
      paragraphs: [
        'By connecting retail operations, financial records and individual device histories, I transformed repetitive manual processes into an integrated production system.',
      ],
      learningsHeading: 'What I learned',
      learnings: [
        'How to translate real retail business requirements into connected application workflows and relational database structures.',
        'How to maintain financial consistency through structured ledger operations, automated calculations and controlled database workflows.',
        'How to integrate different application environments, connecting a .NET desktop application and mobile web interface through a shared backend.',
      ],
    },
    fullCaseStudyCta: {
      heading:
        'Want to explore how I transformed the business workflows into a production ERP?',
      description:
        'Read the complete engineering case study, including business analysis, architectural decisions and implementation details.',
      buttonLabel: 'Read Full TEDDY Mobile Case Study',
      mediumArticleUrl: '',
    },
  },
  {
    slug: 'clearfix-mobile',
    portfolioProjectId: 'clearfix-mobile-pos',
    index: '02',
    seoTitle: 'ClearFix Mobile — Cloud POS Case Study | Pathum Sanjaya Bandara',
    seoDescription:
      'A cloud-based POS system connecting device repairs, customer quotations, billing, spare parts inventory and customer credit management.',
    disclaimer:
      'Privately commissioned production system. All details and screenshots in this case study are shared with the client’s approval and full consent; source code, live URLs, and client invoice templates remain confidential.',
    hero: {
      category: 'Cloud POS & Repair Management',
      title: 'ClearFix Mobile',
      tagline:
        'Engineering a unified repair management and financial operations platform.',
      description:
        'A cloud-based POS system connecting device repairs, customer quotations, billing, spare parts inventory and customer credit management.',
      meta: [
        { label: 'Role', value: 'Freelance Full-Stack Developer' },
        { label: 'Delivery', value: 'Independent End-to-End Client Delivery' },
        { label: 'Location', value: 'Kurunegala, Sri Lanka' },
        { label: 'Timeline', value: 'September 2026 – Present' },
        { label: 'Status', value: 'In Production' },
        { label: 'Daily Users', value: '2 Staff' },
      ],
      screenshots: [
        {
          src: '/assets/projects/clearfix-mobile/owner-dashboard.png',
          label: '01 · Owner Dashboard',
          alt: 'ClearFix Mobile Owner Dashboard showing reporting period, ticket count, revenue, profit, and revenue vs profit analytics',
          caption:
            'Owner dashboard monitoring issued invoices, advances, revenue, owner-only profit metrics, and daily ledger navigation.',
        },
        {
          src: '/assets/projects/clearfix-mobile/quotations.png',
          label: '02 · Repair Quotations',
          alt: 'ClearFix Mobile Quotations screen with customer details, phone model, IMEI, diagnostic issue checklist, and line pricing',
          caption:
            'Structured repair quotation builder capturing device model, IMEI, hardware diagnostic checklist, and repair line items.',
        },
        {
          src: '/assets/projects/clearfix-mobile/audit-log.png',
          label: '03 · Financial Audit Log',
          alt: 'ClearFix Mobile Audit Log recording LedgerEntryCreated, CustomerCreditAdded, and CustomerCreditRepaid events with timestamps',
          caption:
            'Immutable financial audit log tracking ledger entries, customer credit additions, and FIFO credit repayments with user and timestamp accountability.',
        },
      ],
    },
    overview: {
      subheading: 'Building a connected repair and financial management platform.',
      paragraphs: [
        'ClearFix Mobile is a cloud-based POS and repair-management platform I developed for a mobile repair business. It connects repair records, customer quotations, spare-parts inventory, billing and customer credit in one system.',
        'My main engineering focus was server-side financial processing, particularly FIFO repayment allocation and atomic database transactions.',
      ],
      metrics: [
        {
          value: '2',
          label: 'Daily Active Staff',
          context: 'Operating in production since September 2026',
        },
        {
          value: 'Unified',
          label: 'Repairs, Billing & Credit Platform',
          context: 'Backed by atomic PL/pgSQL transactions and audit trails',
        },
        {
          value: 'End-to-End',
          label: 'Independent Client Delivery',
          context: 'Full-stack architecture, database engineering, and security',
        },
      ],
    },
    challenge: {
      subheading: 'Managing interconnected repair and financial workflows.',
      introParagraphs: [
        'A mobile repair business requires repair jobs, customer quotations, spare-parts inventory, billing and outstanding customer balances to work together.',
        'During requirements analysis, I identified six key challenges:',
      ],
      bottlenecks: [
        'Coordinating repair records with quotations and billing.',
        'Managing spare parts alongside repair operations.',
        'Maintaining accurate customer credit balances.',
        'Allocating partial repayments correctly across outstanding debts.',
        'Preventing inconsistent financial records during interconnected transactions.',
        'Maintaining accountability for financial operations.',
      ],
      closingParagraph: '',
      closingParagraphs: [],
    },
    approach: {
      subheading: 'Building operational efficiency around financial integrity.',
      paragraphs: [
        'I designed the platform around two priorities: connecting repair, quotation, inventory and billing workflows, and moving sensitive financial processing away from the frontend.',
        'Supabase, PostgreSQL, Deno Edge Functions and PL/pgSQL procedures provide the backend infrastructure for controlled repayment, settlement and audit operations.',
      ],
    },
    features: [
      {
        index: '01',
        title: 'Integrated Repair, Quotations & Inventory',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        paragraphs: [
          'I connected repair intake, device records, customer quotations, spare-parts inventory and billing into one operational workflow.',
          'Quotations capture device details, IMEI, diagnostic issues and labour or replacement-part line items, then flow into billing while keeping associated parts linked to the repair.',
        ],
        screenshot: {
          src: '/assets/projects/clearfix-mobile/quotations.png',
          alt: 'ClearFix Mobile Quotations screen with device model, IMEI, issue checklist, and pricing',
          caption:
            'Repair quotation interface capturing phone model, IMEI, diagnostic checklist, and repair line items connected directly to billing.',
        },
        showSchematicWithScreenshot: true,
        schematicCaption:
          'Quotations flow into billing while associated parts remain linked to the repair record.',
        schematicId: 'clearfix-billing-inventory',
      },
      {
        index: '02',
        title: 'Automated FIFO Supplier Repayment',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        paragraphs: [
          'Partial supplier payments made by the shop may need to settle multiple outstanding supplier balances.',
          'I implemented a FIFO repayment mechanism using PL/pgSQL stored procedures and Deno Edge Functions. Payments to suppliers are allocated to the oldest outstanding debt first, with any remaining amount applied to subsequent balances.',
        ],
        hideSchematicCaption: true,
        schematicId: 'clearfix-fifo-repayment',
      },
      {
        index: '03',
        title: 'Database-Level Financial Integrity',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        paragraphs: [
          'I implemented PL/pgSQL procedures that execute related financial updates within a single database transaction.',
          'All operations commit together, or the transaction rolls back if an operation fails, preventing partial ledger writes. Sensitive settlement rules execute server-side rather than relying on frontend calculations.',
        ],
        hideSchematicCaption: true,
        schematicId: 'clearfix-atomic-transactions',
      },
      {
        index: '04',
        title: 'Security & Transaction Auditability',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        paragraphs: [
          'Implemented Supabase Authentication, Row-Level Security and Role-Based Access Control to separate cashier permissions from administrative functions.',
          'Financial audit logging records events such as ledger-entry creation, customer credit additions and repayments, preserving timestamps and transaction accountability.',
        ],
        screenshot: {
          src: '/assets/projects/clearfix-mobile/audit-log.png',
          alt: 'ClearFix Mobile Audit Log tracking LedgerEntryCreated, CustomerCreditAdded, and CustomerCreditRepaid actions',
          caption:
            'Dedicated financial audit log capturing ledger postings, credit issuances, and credit repayments with timestamps and user roles.',
        },
        schematicId: 'clearfix-security-audit',
      },
    ],
    architecture: {
      variant: 'clearfix',
      subheading: 'A cloud POS architecture with server-side financial processing.',
      summary:
        'The React and TypeScript frontend communicates with Supabase. Authentication, RLS and RBAC control access, while Deno Edge Functions and PL/pgSQL procedures execute sensitive financial operations within PostgreSQL.',
      layers: [
        {
          id: 'frontend',
          title: 'Frontend',
          badge: 'Client Application',
          items: ['React', 'TypeScript'],
        },
        {
          id: 'security',
          title: 'Security',
          badge: 'Access Control',
          items: [
            'Supabase Authentication',
            'Row-Level Security',
            'Role-Based Access Control',
          ],
        },
        {
          id: 'backend',
          title: 'Backend',
          badge: 'Supabase & Server Logic',
          items: [
            'Supabase',
            'PostgreSQL',
            'PL/pgSQL stored procedures',
            'Deno Edge Functions',
          ],
        },
        {
          id: 'financial',
          title: 'Financial Processing',
          badge: 'Database Guarantees',
          items: [
            'Atomic database transactions',
            'Financial audit logging',
          ],
        },
      ],
      relationships: [],
    },
    highlights: [],
    impact: {
      subheading: 'Bringing repair operations and financial management into one platform.',
      paragraphs: [
        'The system has been deployed for daily operations since September 2026 and is used by two employees.',
        'By connecting repair jobs, quotations, spare-parts inventory and billing, it reduces the need for disconnected operational records. FIFO repayment automation reduces manual debt allocation, while atomic transactions and audit logging improve financial consistency and traceability.',
      ],
      metrics: [],
      outcomes: [],
    },
    techStack: [
      {
        category: 'Frontend',
        items: ['React', 'TypeScript'],
      },
      {
        category: 'Backend',
        items: ['Supabase', 'PostgreSQL', 'Deno Edge Functions'],
      },
      {
        category: 'Database Engineering',
        items: ['PL/pgSQL', 'Atomic Transactions'],
      },
      {
        category: 'Security',
        items: ['Supabase Auth', 'RLS', 'RBAC'],
      },
    ],
    fullCaseStudyCta: {
      heading:
        'Interested in how I engineered financial integrity into a repair management platform?',
      description:
        'Explore the complete case study covering the business challenges, database architecture, FIFO repayment mechanism and financial transaction design.',
      buttonLabel: 'Read Full ClearFix Mobile Case Study',
      mediumArticleUrl: '',
    },
  },
  {
    slug: 'coco-care',
    portfolioProjectId: 'coco-care',
    index: '03',
    sectionOrder: 'solution-first',
    sectionTitles: {
      deliverables: 'Engineering Deliverables',
      architecture: 'System Architecture & AI Pipelines',
      finalThoughts: 'Project Outcome & Final Thoughts',
    },
    seoTitle: 'Coco Care — Agricultural AI Case Study | Pathum Sanjaya Bandara',
    seoDescription:
      'An AI-powered coconut farming platform combining Azure Custom Vision leaf classification, structured symptom assessment, CRI-grounded RAG assistance, and Leaflet geographic disease monitoring.',
    disclaimer:
      'Collaborative 5-member academic project. Source code is publicly available on GitHub.',
    hero: {
      category: 'Agricultural AI & Intelligent Disease Monitoring',
      title: 'Coco Care',
      tagline:
        'Connecting coconut disease diagnosis, agricultural knowledge and regional monitoring through AI.',
      description:
        'Developed by a five-member team, Coco Care connects farmers, agricultural officers and administrators through one integrated platform.',
      meta: [
        { label: 'Role', value: 'Backend Developer & Team Coordinator' },
        { label: 'Team', value: '5 Members' },
        { label: 'Project Type', value: 'Collaborative Academic Project' },
        { label: 'Domain', value: 'Agricultural Technology / AI' },
        { label: 'Status', value: 'Live Demo Available' },
      ],
      links: [
        {
          label: 'Explore Live Application',
          href: 'https://d2qjqi3wenjlo5.cloudfront.net',
          variant: 'primary',
        },
        {
          label: 'View Source Code',
          href: 'https://github.com/pathum-sb/Coco-care',
          variant: 'secondary',
        },
      ],
      screenshots: [
        {
          src: '/assets/projects/coco-care/landing.jpg',
          label: '01 · Platform Overview',
          alt: 'Coco Care landing page introducing the AI Powered Coconut Farmer Supporting System',
          caption: '',
        },
        {
          src: '/assets/projects/coco-care/leaf-diagnosis.jpg',
          label: '02 · AI Leaf Diagnosis',
          alt: 'Coco Care AI Leaf Diagnosis screen for uploading coconut leaf images and viewing disease predictions',
          caption: '',
        },
        {
          src: '/assets/projects/coco-care/rag-chatbot.png',
          label: '03 · CRI RAG Assistant',
          alt: 'Coco Care AI Farming Assistant connected to the CRI knowledge base with source citation link',
          caption: '',
        },
      ],
    },
    overview: {
      subheading: 'Connecting agricultural intelligence with practical farming operations.',
      paragraphs: [
        'Coco Care helps coconut farmers identify potential diseases, access agricultural guidance and monitor regional disease activity.',
        'It combines Azure Custom Vision, symptom assessments, a CRI-grounded AI assistant, geographic monitoring and officer verification.',
      ],
      closingParagraph:
        "My primary responsibility was backend engineering and AI integration, connecting the application's diagnostic workflows, knowledge retrieval pipeline and external AI services through structured REST APIs.",
      metrics: [],
    },
    challengeAndOutcome: {
      challengeHeading:
        'Coconut farmers need more than isolated disease detection tools.',
      challengeParagraphs: [
        'Identifying coconut diseases, accessing reliable agricultural guidance and monitoring regional disease activity can be difficult without timely expert support. Agricultural officers also need an effective way to review reports, verify suspected cases and monitor affected areas.',
      ],
      outcomeHeading: 'The Solution',
      outcomeSubheading:
        'Coco Care brings these operations into one integrated agricultural platform.',
      outcomeParagraphs: [
        'Farmers can diagnose diseases through image classification and symptom assessments, access a CRI-grounded AI assistant, receive nearby disease alerts and monitor local weather. Agricultural officers can review and verify reports, while administrators manage farms, users and platform operations.',
      ],
    },
    challenge: {
      subheading: '',
      introParagraphs: [],
      bottlenecks: [],
      closingParagraph: '',
      closingParagraphs: [],
    },
    approach: {
      subheading: '',
      paragraphs: [],
    },
    solutionIntro: {
      subheading: 'Five interconnected engineering capabilities powering Coco Care.',
      description: '',
    },
    features: [
      {
        index: '01',
        title: 'Hybrid Coconut Disease Diagnosis',
        subheading: 'Combining computer vision and structured symptom assessment.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [],
        implementedItems: [
          'Integrated Azure Custom Vision for coconut leaf classification and confidence-based disease predictions.',
          'Combined image predictions with structured symptom assessments to refine diagnosis results.',
          'Developed weighted symptom questionnaires covering leaf, stem/trunk, bud/crown and fruit/nut conditions.',
          'Implemented disease ranking, severity assessment and identification of cases requiring agricultural officer review.',
        ],
        schematicId: 'coco-hybrid-diagnosis',
      },
      {
        index: '02',
        title: 'CRI-Grounded Agricultural AI Assistant',
        subheading: 'RAG-powered agricultural guidance grounded in CRI research.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [],
        implementedItems: [
          'Built a RAG pipeline using 11 CRI documents, Gemini Embeddings and PostgreSQL pgvector.',
          'Implemented document chunking and generation of 768-dimensional embeddings.',
          'Developed semantic retrieval using cosine similarity, relevance re-ranking and keyword fallback.',
          'Integrated Groq (llama-3.3-70b-versatile) to generate context-grounded answers with source references.',
          'Added source article access and agricultural officer guidance for unsupported queries.',
        ],
        screenshot: {
          src: '/assets/projects/coco-care/rag-chatbot.png',
          alt: 'Coco Care AI Farming Assistant conversation grounded in the CRI knowledge base with source article reference',
          caption: '',
        },
        showSchematicWithScreenshot: true,
        schematicId: 'coco-rag-pipeline',
      },
      {
        index: '03',
        title: 'Human-in-the-Loop Disease Verification',
        subheading: 'Connecting AI-assisted diagnosis with agricultural officer expertise.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [],
        implementedItems: [
          'Developed a structured reporting workflow storing diagnosis results, symptoms, confidence scores and farm details with pending verification status.',
          'Enabled agricultural officers to review reports within their assigned regions.',
          'Implemented diagnostic evidence review, comments and verify/reject actions.',
          'Connected officer decisions to report status updates and subsequent disease alert generation.',
          'Established a human-in-the-loop workflow where AI predictions support, rather than replace, agricultural expertise.',
        ],
        schematicId: 'coco-officer-verification',
      },
      {
        index: '04',
        title: 'Geographic Disease Monitoring & Nearby Alerts',
        subheading: 'Connecting individual disease reports with regional awareness.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [],
        implementedItems: [
          'Integrated geographic coordinates into farm records to map disease reports to actual locations.',
          'Developed an interactive Leaflet disease heatmap with filters for disease type, district, date range and risk/confidence weight.',
          'Implemented Haversine distance calculations to identify nearby farms.',
          'Automated proximity-based alerts for high-confidence AI-suspected and officer-verified reports using a configurable radius.',
          'Distinguished suspected and verified alerts, with automatic removal of alerts associated with rejected reports.',
        ],
        schematicId: 'coco-geo-alerts',
      },
      {
        index: '05',
        title: 'Role-Based Platform & Agricultural Monitoring',
        subheading: 'A unified platform with separate operational experiences.',
        problemLabel: '',
        solutionLabel: '',
        benefitLabel: '',
        hideProblemSolutionBenefit: true,
        hideSchematicCaption: true,
        paragraphs: [],
        implementedItems: [
          {
            text: 'Developed three role-based dashboards backed by a shared REST API:',
            subItems: [
              {
                label: 'Farmer:',
                text: 'Disease diagnosis, AI assistance, weather, reports and notifications.',
              },
              {
                label: 'Agricultural Officer:',
                text: 'Disease report review and verification.',
              },
              {
                label: 'Administrator:',
                text: 'User and farm management, reports, notifications and system monitoring.',
              },
            ],
          },
          'Integrated OpenWeatherMap for current conditions, multi-day forecasts and farming-oriented weather tips.',
          'Implemented JWT authentication, bcrypt password hashing, request validation and role-based middleware.',
          'Enforced farm ownership restrictions for farmer submissions and regional access controls for agricultural officers.',
        ],
        schematicId: 'coco-rbac-weather',
      },
    ],
    architecture: {
      variant: 'coco-care',
      subheading:
        'A modular backend connecting application workflows, AI services and agricultural data.',
      summary:
        'Coco Care follows a modular monolithic backend architecture built using Node.js, Express and TypeScript, separating REST API routes, controllers, business logic and services, database repositories, and external AI integrations (Routes → Controllers → Services → Repositories → PostgreSQL).',
      summaryParagraphs: [
        'Coco Care follows a modular monolithic backend architecture built using Node.js, Express and TypeScript.',
        'The backend separates REST API routes, controllers, business logic and services, database repositories, and external AI integrations following the flow: Routes → Controllers → Services → Repositories → PostgreSQL.',
      ],
      layers: [],
      relationships: [],
    },
    contributions: {
      subheading: 'Backend engineering and AI integration within a collaborative platform.',
      intro:
        'Coco Care was developed by a five-member team. My primary responsibility was backend engineering and coordination of technical development.',
      items: [
        {
          title: 'Backend API Engineering',
          description:
            'Designed and implemented modular REST API functionality using Node.js, Express and TypeScript, separating request handling, business logic and database operations.',
        },
        {
          title: 'AI Integration',
          description:
            "Integrated Azure Custom Vision for coconut leaf disease classification and connected the diagnostic workflow with the application's backend services.",
        },
        {
          title: 'RAG Engineering',
          description:
            'Implemented the agricultural knowledge retrieval pipeline using Gemini Embeddings, PostgreSQL pgvector and Groq, including document preparation, embedding generation, semantic retrieval and grounded response generation.',
        },
        {
          title: 'Testing & Quality Assurance',
          description:
            'Developed backend tests using Jest and Supertest to validate API functionality, RAG processing, AI integrations and disease-related logic.',
        },
        {
          title: 'Team Coordination',
          description:
            "Coordinated development progress and supported the integration of the platform's frontend, backend and AI components.",
        },
      ],
    },
    highlights: [],
    impact: {
      subheading: '',
      paragraphs: [],
      metrics: [],
      outcomes: [],
    },
    techStackSubheading: 'Technologies used to build the platform.',
    techStack: [
      {
        category: 'Frontend',
        items: [
          'React 18',
          'TypeScript',
          'Vite 6',
          'React Router 7',
          'Tailwind CSS v4',
          'TanStack Query',
        ],
      },
      {
        category: 'Maps & Visualization',
        items: ['Leaflet', 'React Leaflet', 'Recharts'],
      },
      {
        category: 'Backend',
        items: ['Node.js 20+', 'Express 4', 'TypeScript', 'Zod'],
      },
      {
        category: 'Database',
        items: ['PostgreSQL 16', 'pgvector'],
      },
      {
        category: 'AI & Machine Learning',
        items: [
          'Azure Custom Vision',
          'Google Gemini Embeddings',
          'Groq',
        ],
      },
      {
        category: 'External Integrations',
        items: ['OpenWeatherMap'],
      },
      {
        category: 'Authentication & Security',
        items: ['JWT', 'bcrypt'],
      },
      {
        category: 'Testing',
        items: ['Jest', 'Supertest'],
      },
      {
        category: 'Infrastructure',
        items: ['Docker Compose', 'AWS CloudFront'],
      },
    ],
    finalThoughts: {
      subheading: 'Bringing agricultural intelligence into one connected platform.',
      paragraphs: [],
      bulletPoints: [
        'Connected computer vision, knowledge retrieval, structured data processing and geographic monitoring to support agricultural decision-making.',
        'Contributed to backend engineering, integrating external AI services, relational databases, REST APIs and agricultural knowledge.',
        'Strengthened my experience in modular backend architecture, AI integration, RAG pipelines and collaborative full-stack development.',
      ],
      statementHeading: 'Final statement',
      statementParagraphs: [
        'Building useful AI systems requires more than integrating a model. It requires reliable data, structured workflows, appropriate verification and thoughtful system architecture.',
        'Coco Care was an opportunity to apply those principles to a real agricultural problem.',
      ],
      links: [
        {
          label: 'Explore Coco Care',
          href: 'https://d2qjqi3wenjlo5.cloudfront.net',
          variant: 'primary',
        },
        {
          label: 'View Source Code',
          href: 'https://github.com/pathum-sb/Coco-care',
          variant: 'secondary',
        },
      ],
    },
    fullCaseStudyCta: {
      heading: '',
      description: '',
      buttonLabel: '',
      mediumArticleUrl: '',
    },
  },
  {
    slug: 'altera',
    portfolioProjectId: 'altera-simulation',
    index: '04',
    sectionOrder: 'solution-first',
    sectionTitles: {
      deliverables: 'Technical Details',
      architecture: 'System Architecture',
      finalThoughts: 'Final Thoughts',
    },
    seoTitle: 'AltEra — AI Simulation Platform Case Study | Pathum Sanjaya Bandara',
    seoDescription:
      'An AI-powered alternate-history platform that lets users change real historical events and explore their consequences through branching timelines, museum artifact analysis and community-created simulations.',
    disclaimer: '',
    hero: {
      category: 'AI-powered alternate-history simulation platform',
      title: 'AltEra',
      tagline: 'Simulate the Unseen.',
      description:
        'An AI-powered alternate-history platform that lets users change real historical events and explore their consequences through branching timelines, museum artifact analysis and community-created simulations.',
      meta: [
        { label: 'Role', value: 'Backend Developer, AI Integration' },
        { label: 'Category', value: 'AI-powered alternate-history simulation platform' },
        { label: 'Recognition', value: '1st Place · Convex Tech Stream, Cursor Buildathon 2026' },
        { label: 'Team', value: '4 members' },
      ],
      links: [
        {
          label: 'Live Demo',
          href: 'https://altera-sepia.vercel.app/',
          variant: 'primary',
        },
        {
          label: 'GitHub',
          href: 'https://github.com/pathum-sb/altera',
          variant: 'secondary',
        },
        {
          label: 'Demo Video',
          href: 'https://youtu.be/uXwTIhtESJk',
          variant: 'secondary',
        },
      ],
      screenshots: [
        {
          src: '/assets/projects/altera/landing.jpg',
          label: '01 · AltEra Landing',
          alt: 'AltEra landing interface titled Simulate the Unseen with Scan Artifact and Browse Timelines actions',
          caption: '',
        },
        {
          src: '/assets/projects/altera/timelines.jpg',
          label: '02 · Historical Timelines',
          alt: 'AltEra Historical Timelines browser displaying era cards and critical historical incidents',
          caption: '',
        },
        {
          src: '/assets/projects/altera/community.jpg',
          label: '03 · Community Simulations',
          alt: 'AltEra Community page showing published alternate-history timelines and trending simulations',
          caption: '',
        },
      ],
    },
    overview: {
      subheading: 'Change history. Create chaos. Challenge others to restore it.',
      paragraphs: [
        'AltEra is a community-driven alternate-history platform that turns historical what-if scenarios into interactive games and fun learning experiences. Players can start by uploading a photograph of a historical artifact, allowing AI to generate an alternate timeline, or choose from pre-created historical timelines.',
        'Throughout each timeline, AI introduces three possible decisions at key historical events. Every choice changes subsequent events, creating unexpected consequences and increasingly chaotic alternative histories.',
        'Players can publish their altered timelines and challenge others to untangle the chaos by making decisions that restore a coherent historical outcome. By embracing imaginative AI-generated scenarios, AltEra makes exploring historical cause and effect an interactive, creative and collaborative experience.',
      ],
      metrics: [],
    },
    challengeAndOutcome: {
      challengeHeading: '',
      challengeParagraphs: [
        'Transforming a single historical what-if question into a structured, plausible alternate timeline requires more than a simple AI response. The platform needed multi-stage generation, interactive branching decisions, persistent simulations and reliable AI workflows suitable for live demonstrations.',
      ],
      outcomeHeading: 'The Outcome',
      outcomeParagraphs: [
        'Built an interactive alternate-history platform combining two-phase AI generation, museum artifact recognition, timeline stabilization and real-time community publishing. Convex manages persistent application state while Groq powers AI text and vision workflows.',
      ],
    },
    challenge: {
      subheading: '',
      introParagraphs: [],
      bottlenecks: [],
      closingParagraph: '',
      closingParagraphs: [],
    },
    approach: {
      subheading: '',
      paragraphs: [],
    },
    solutionIntro: {
      subheading: 'Backend engineering, AI integration and persistence.',
      description: '',
    },
    features: [],
    technicalDetails: [
      {
        title: 'Backend Architecture',
        items: [
          {
            label: 'Convex Queries & Mutations',
            text: 'Application data and state management.',
          },
          {
            label: 'Node.js Actions',
            text: 'Server-side AI and external API workflows.',
          },
          {
            label: 'Integrated Services',
            text: 'Authentication, file storage and real-time subscriptions.',
          },
        ],
      },
      {
        title: 'AI Integration',
        items: [
          {
            label: 'Groq LLMs',
            text: 'Alternate-history generation and branching narratives.',
          },
          {
            label: 'Groq Vision',
            text: 'Museum artifact recognition and historical context extraction.',
          },
          {
            label: 'AI-Assisted Decisions',
            text: 'Dynamic consequences based on player choices.',
          },
        ],
      },
      {
        title: 'Simulation Engine',
        items: [
          {
            label: 'Two-Phase Generation',
            text: 'Immediate consequences followed by global outcomes.',
          },
          {
            label: 'Branching Decisions',
            text: 'Three choices at key historical events.',
          },
          {
            label: 'Chaos Management',
            text: 'Structured AI responses and bounded chaos scores.',
          },
        ],
      },
      {
        title: 'Community & Persistence',
        items: [
          {
            label: 'Private & Public Simulations',
            text: 'Save or publish alternate timelines.',
          },
          {
            label: 'Real-Time Updates',
            text: 'Convex-powered community synchronization.',
          },
          {
            label: 'Timeline Remixing',
            text: 'Branch from existing public simulations.',
          },
        ],
      },
      {
        title: 'Reliability & Usage Tracking',
        items: [
          {
            label: 'Demo Mode',
            text: 'Deterministic fixtures using ?demo=1.',
          },
          {
            label: 'Rate-Limit Handling',
            text: 'Fallback handling for API limitations.',
          },
          {
            label: 'Usage Monitoring',
            text: 'Per-user Groq and Serper API usage and cost tracking.',
          },
        ],
      },
    ],
    architecture: {
      variant: 'altera',
      subheading: 'Frontend, Convex cloud backend and external AI services.',
      summary:
        'Next.js 16 + React 19 frontend hosted on Vercel, connected via Convex Client and Convex Auth to Convex Queries, Mutations, Node Actions, Convex Database, Convex File Storage, Groq AI (Text & Vision) and Serper Images.',
      layers: [],
      relationships: [],
    },
    highlights: [],
    impact: {
      subheading: '',
      paragraphs: [],
      metrics: [],
      outcomes: [],
    },
    techStack: [
      {
        category: 'Frontend',
        items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui', 'Radix UI'],
      },
      {
        category: 'Backend & Data',
        items: ['Convex', 'Convex Auth'],
      },
      {
        category: 'AI & Integrations',
        items: ['Groq LLM', 'Groq Vision', 'Serper Images'],
      },
      {
        category: 'Visualisation & Deployment',
        items: ['Framer Motion', 'OGL', 'Three.js', 'Vercel'],
      },
    ],
    finalThoughts: {
      subheading:
        'AltEra combines multi-stage AI generation with user-controlled branching and persistent community experiences.',
      paragraphs: [
        'My contribution focused on backend engineering, Groq AI integration, Convex simulation workflows and coordinating development across a four-member team.',
      ],
      learningsHeading: 'What I Learned',
      learnings: [
        'Designing multi-stage AI workflows with interactive user-controlled decisions.',
        'Integrating LLM and vision services into a structured backend architecture.',
        'Managing persistent application state, real-time updates, AI response normalization and API usage tracking.',
        'Coordinating technical tasks and development progress within a team.',
      ],
    },
    recognition: {
      title: '1st Place · Convex Tech Stream',
      event: 'Initial round of Cursor Buildathon 2026.',
      team: 'Team of four members.',
    },
    fullCaseStudyCta: {
      heading: '',
      description: '',
      buttonLabel: '',
      mediumArticleUrl: '',
    },
  },
  {
    slug: 'smart-helmet',
    portfolioProjectId: 'smart-worker-helmet',
    index: '05',
    sectionOrder: 'solution-first',
    sectionTitles: {
      deliverables: 'Key Feature Modules',
      architecture: 'System Architecture & Pipelines',
      finalThoughts: 'Project Outcome',
    },
    seoTitle: 'SmartGuard Helmet — IoT Case Study | Pathum Sanjaya Bandara',
    seoDescription:
      'An IoT-powered worker safety platform combining embedded ESP8266 sensing, automated hazard detection, MongoDB telemetry persistence, and real-time Socket.IO monitoring.',
    disclaimer:
      'Prototype IoT engineering project. Current firmware uses placeholder GPS coordinates; real GPS module integration is a planned roadmap item.',
    hero: {
      category: 'IoT / Full-Stack Engineering',
      title: 'SmartGuard Helmet',
      tagline:
        'An IoT-powered worker safety platform combining embedded sensing, automated hazard detection, and real-time monitoring.',
      description:
        'Transforms a conventional construction helmet into a connected worker-safety device through an end-to-end workflow: Smart Helmet → IoT Backend → Safety Rules Engine → MongoDB → Real-Time Dashboard.',
      meta: [
        { label: 'Project Type', value: 'IoT / Full-Stack Engineering' },
        { label: 'Hardware', value: 'NodeMCU ESP8266' },
        { label: 'Frontend', value: 'React + TypeScript' },
        { label: 'Backend', value: 'Node.js + Express' },
        { label: 'Database', value: 'MongoDB' },
        { label: 'Real-Time', value: 'Socket.IO' },
      ],
      links: [
        {
          label: 'GitHub Repository',
          href: 'https://github.com/pathum-sb/Smart-Construction-Helmet',
          variant: 'primary',
        },
        {
          label: 'Demo Video',
          href: 'https://youtu.be/kC_5d1YtUyg',
          variant: 'secondary',
        },
      ],
    },
    overview: {
      subheading: 'Connecting embedded helmet sensing with real-time supervisor visibility.',
      paragraphs: [
        'Construction workers face heat stress, falls, low-visibility environments, and sudden on-site emergencies where delayed detection increases safety risks. This system integrates environmental and motion sensors directly into a standard safety helmet, streaming structured telemetry every three seconds to a Node.js backend.',
        'Incoming readings are authenticated per device, validated against strict schemas, evaluated by a configurable safety rules engine, persisted in MongoDB, and pushed live over Socket.IO to a React + TypeScript monitoring dashboard. Current firmware supplies placeholder GPS coordinates for the worker map interface, with physical GPS hardware integration planned as a future roadmap enhancement.',
      ],
      metrics: [],
    },
    challengeAndOutcome: {
      challengeHeading: 'Bridging physical edge hardware with reliable real-time hazard monitoring.',
      challengeParagraphs: [
        'Embedded microcontrollers have constrained memory and intermittent connectivity, yet safety monitoring requires consistent telemetry ingestion, authenticated device communication, and immediate differentiation between routine warnings and life-safety emergencies.',
      ],
      outcomeHeading: 'The Outcome',
      outcomeSubheading: 'An end-to-end IoT safety telemetry and incident response platform.',
      outcomeParagraphs: [
        'Engineered a five-layer architecture uniting ESP8266 firmware, SHA-256 device authentication, AJV payload validation, configurable safety thresholds with five-minute deduplication, MongoDB TTL telemetry storage, and real-time Socket.IO dashboard alerts.',
      ],
    },
    challenge: {
      subheading: '',
      introParagraphs: [],
      bottlenecks: [],
      closingParagraph: '',
      closingParagraphs: [],
    },
    approach: {
      subheading: '',
      paragraphs: [],
    },
    solutionIntro: {
      subheading: 'Six interconnected modules spanning embedded sensing to supervisor analytics.',
      description: '',
    },
    features: [],
    technicalDetails: [
      {
        title: '01 · Sensor-Integrated Smart Helmet',
        items: [
          { label: 'Environmental Sensing:', text: 'DHT11 temperature and humidity monitoring.' },
          { label: 'Motion & Proximity:', text: 'MPU6050 motion sensing and HC-SR04 proximity detection.' },
          {
            label: 'Visibility & Emergency:',
            text: 'LDR ambient-light detection, emergency SOS button, LED headlamp, and audible buzzer.',
          },
        ],
      },
      {
        title: '02 · Real-Time IoT Telemetry Pipeline',
        items: [
          {
            label: 'Structured Ingestion:',
            text: 'Structured JSON telemetry over HTTP at a three-second transmission interval.',
          },
          {
            label: 'Security & Validation:',
            text: 'Per-device API key authentication and AJV schema validation.',
          },
          {
            label: 'Enrichment:',
            text: 'Server-side sensor calculations (heat index) and anomaly detection.',
          },
        ],
      },
      {
        title: '03 · Configurable Safety Rules Engine',
        items: [
          {
            label: 'Critical Hazards:',
            text: 'Automated fall detection and manual emergency SOS detection.',
          },
          {
            label: 'Exposure Warnings:',
            text: 'High heat-index warnings and prolonged low-light exposure tracking.',
          },
          {
            label: 'Alert Hygiene:',
            text: 'Configurable safety thresholds with five-minute alert deduplication.',
          },
        ],
      },
      {
        title: '04 · Real-Time Incident Detection & Response',
        items: [
          {
            label: 'Live Delivery:',
            text: 'Socket.IO integration pushing live telemetry updates and critical alert notifications.',
          },
          {
            label: 'Supervisor Attention:',
            text: 'Audible notifications and alert modals for critical incidents.',
          },
          {
            label: 'Resolution Workflow:',
            text: 'Supervisor acknowledgement and structured incident management.',
          },
        ],
      },
      {
        title: '05 · Worker & Device Management',
        items: [
          {
            label: 'Provisioning:',
            text: 'Worker management, device registration, and individual device API keys.',
          },
          {
            label: 'Assignments:',
            text: 'Device-to-worker assignments linking live hardware telemetry to personnel.',
          },
          {
            label: 'Access Control:',
            text: 'Role-based workflows for Admin, Supervisor, and Worker roles.',
          },
        ],
      },
      {
        title: '06 · Safety Analytics & Exposure Monitoring',
        items: [
          {
            label: 'Trend Charts:',
            text: 'Temperature, humidity, ambient-light, and heat-index analytics across 24-hour and 7-day charts.',
          },
          {
            label: 'Exposure Insights:',
            text: 'Worker exposure summaries, safety statistics, and incident counts.',
          },
          {
            label: 'Site Map:',
            text: 'Worker map interface (currently using placeholder GPS coordinates; real GPS module planned).',
          },
        ],
      },
    ],
    architecture: {
      variant: 'smart-helmet',
      subheading: 'Five-layer IoT architecture from ESP8266 edge sensors to live supervisor dashboards.',
      summary:
        'Connects NodeMCU ESP8266 sensor nodes to a Node.js + Express backend with device authentication, AJV validation, MongoDB persistence, Socket.IO real-time broadcasting, and a React + TypeScript safety dashboard.',
      layers: [],
      relationships: [],
    },
    highlights: [],
    impact: {
      subheading: '',
      paragraphs: [],
      metrics: [],
      outcomes: [],
    },
    engineeringChallenges: [
      {
        title: 'Hardware-to-Software Integration',
        challenge:
          'Coordinating multiple heterogeneous sensors (DHT11, MPU6050, LDR, HC-SR04, SOS button) alongside local LED headlamp and buzzer actuators on a resource-constrained NodeMCU ESP8266.',
        solution:
          'Structured the Arduino C++ firmware into deterministic sampling and actuation loops so local safety feedback (buzzer/headlamp) operates reliably alongside Wi-Fi telemetry transmission.',
      },
      {
        title: 'Reliable Structured Telemetry Communication',
        challenge:
          'Ensuring continuous, predictable sensor reporting from helmet hardware without overwhelming the backend or dropping malformed readings.',
        solution:
          'Standardized a compact JSON telemetry contract transmitted via HTTP POST /api/data on a fixed three-second interval with clear payload fields for sensors, device metadata, and SOS flags.',
      },
      {
        title: 'Individual Device Authentication',
        challenge:
          'Preventing unauthorized or spoofed hardware payloads from injecting false telemetry or triggering fake critical alerts.',
        solution:
          'Issued unique per-device API keys stored as SHA-256 hashes in MongoDB and verified incoming requests using timing-safe hash comparison.',
      },
      {
        title: 'Sensor Data Validation & Enrichment',
        challenge:
          'Raw embedded sensor readings can occasionally contain out-of-range spikes or missing fields while lacking derived safety metrics like heat index.',
        solution:
          'Added AJV JSON Schema validation at the ingestion boundary followed by server-side enrichment to compute heat index and detect anomalous readings before persistence.',
      },
      {
        title: 'Configurable Safety Rules & Alert Deduplication',
        challenge:
          'Continuous 3-second telemetry during a sustained hazard (such as high heat or low light) would flood supervisors with duplicate alerts.',
        solution:
          'Implemented a configurable threshold rules engine with a five-minute deduplication window for recurring warnings while keeping critical events (falls, SOS) immediate.',
      },
      {
        title: 'Real-Time Frontend Synchronization',
        challenge:
          'Supervisors need live telemetry charts, alert modals, and acknowledgement states to stay synchronized across clients without manual page refreshes.',
        solution:
          'Used Socket.IO event channels to broadcast enriched telemetry, critical alert triggers, threshold configuration updates, and supervisor acknowledgements in real time.',
      },
      {
        title: 'Historical Telemetry Storage & TTL Retention',
        challenge:
          'High-frequency 3-second telemetry streams accumulate rapidly in MongoDB if retained indefinitely.',
        solution:
          'Modeled dedicated Telemetry, Alerts, Devices, and Users collections with MongoDB TTL indexes for automated historical telemetry retention supporting 24-hour and 7-day analytics.',
      },
    ],
    techStackSubheading: 'Hardware, firmware, backend, real-time, and frontend stack.',
    techStack: [
      {
        category: 'Hardware',
        items: [
          'NodeMCU ESP8266',
          'DHT11',
          'MPU6050',
          'LDR',
          'HC-SR04',
          'SOS Button',
          'LED Headlamp & Buzzer',
        ],
      },
      {
        category: 'Firmware',
        items: ['Arduino C++', 'ESP8266WiFi', 'HTTPClient'],
      },
      {
        category: 'Frontend',
        items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      },
      {
        category: 'Backend',
        items: ['Node.js', 'Express'],
      },
      {
        category: 'Database',
        items: ['MongoDB', 'TTL Indexes'],
      },
      {
        category: 'Real-Time Communication',
        items: ['Socket.IO'],
      },
      {
        category: 'Security & Validation',
        items: ['SHA-256 API Keys', 'Timing-Safe Comparison', 'AJV JSON Schema', 'RBAC'],
      },
      {
        category: 'Testing',
        items: ['Jest'],
      },
    ],
    finalThoughts: {
      subheading: 'Uniting embedded hardware sensing with full-stack real-time safety monitoring.',
      paragraphs: [
        'The Smart Construction Worker Helmet Monitoring System demonstrates end-to-end IoT engineering across embedded firmware, structured HTTP telemetry ingestion, cryptographic device authentication, configurable safety rules evaluation, MongoDB persistence, and real-time Socket.IO dashboard synchronization.',
        'While the current prototype implements end-to-end sensing, hazard detection, alerting, and analytics using placeholder GPS coordinates on the map interface, physical GPS module integration remains a clear next step on the hardware roadmap.',
      ],
      links: [
        {
          label: 'View GitHub Repository',
          href: 'https://github.com/pathum-sb/Smart-Construction-Helmet',
          variant: 'primary',
        },
        {
          label: 'Watch Demo Video',
          href: 'https://youtu.be/kC_5d1YtUyg',
          variant: 'secondary',
        },
      ],
    },
    fullCaseStudyCta: {
      heading: '',
      description: '',
      buttonLabel: '',
      mediumArticleUrl: '',
    },
  },
];

export const CASE_STUDIES_BY_SLUG: Record<string, EngineeringCaseStudy> = Object.fromEntries(
  CASE_STUDIES.map((study) => [study.slug, study])
);

export function getCaseStudyBySlug(slug: string): EngineeringCaseStudy | null {
  const normalized = slug.trim().toLowerCase();
  return CASE_STUDIES_BY_SLUG[normalized] ?? null;
}

export function getAdjacentCaseStudies(slug: string): {
  prev: EngineeringCaseStudy | null;
  next: EngineeringCaseStudy | null;
} {
  const idx = CASE_STUDIES.findIndex((study) => study.slug === slug);
  if (idx === -1 || CASE_STUDIES.length < 2) {
    return { prev: null, next: null };
  }
  const prev = idx > 0 ? CASE_STUDIES[idx - 1] : null;
  const next = idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : null;
  return { prev, next };
}

export function shouldShowMediumCta(mediumArticleUrl?: string | null): boolean {
  if (!mediumArticleUrl) return false;
  const trimmed = mediumArticleUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
