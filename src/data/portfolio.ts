export type ProjectCategory = 'all' | 'production' | 'ai' | 'iot';

export interface CaseStudySubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CaseStudySection {
  heading: string;
  paragraphs?: string[];
  bulletsHeading?: string;
  bullets?: string[];
  subsections?: CaseStudySubsection[];
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  period: string;
  role: string;
  team: string;
  locationOrContext: string;
  summary: string;
  impactMetric: string;
  impactLabel: string;
  highlights: string[];
  architectureNotes: string[];
  technologies: string[];
  repoUrl?: string;
  demoUrl?: string;
  disclaimer?: string;
  demoLabel?: string;
  caseStudyTitle?: string;
  caseStudyPeriod?: string;
  caseStudyDeliveryScope?: string;
  caseStudyStatus?: string;
  caseStudySections?: CaseStudySection[];
  caseStudySlug?: 'teddy-mobile' | 'clearfix-mobile' | 'coco-care' | 'altera' | 'smart-helmet';
  layoutSpan: 'wide' | 'feature' | 'compact';
  visualType: 'erp' | 'pos' | 'rag' | 'timeline' | 'iot';
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  client: string;
  location: string;
  period: string;
  summary: string;
  bullets: string[];
  linkedProjectId: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ApproachPhase {
  index: string;
  title: string;
  summary: string;
  focus: string;
}

export interface RecognitionItem {
  id: string;
  category: 'honour' | 'certification' | 'volunteering';
  title: string;
  organization: string;
  period: string;
  detail: string;
  credentialLabel: string;
}

export interface ReferenceItem {
  name: string;
  title: string;
  institution: string;
  qualifications: string;
  email: string;
}

export const PROFILE = {
  fullName: 'Pathum Sanjaya Bandara',
  shortName: 'Pathum Sanjaya',
  role: 'Software Engineering Intern & Full-Stack Developer',
  location: 'Colombo, Sri Lanka',
  phone: '+94 75 964 5875',
  email: 'pathumsanjaya.me@gmail.com',
  githubUrl: 'https://github.com/pathum-sb',
  linkedinUrl: 'https://www.linkedin.com/in/pathumsanjaya',
  cvPdfPath: '/assets/aistudio/ICT23815_S.B.M.P.S_Bandara_Software_Technology_2504525f.pdf',
  heroHeadlinePrefix: 'Engineering',
  heroHeadlineSerif: 'full-stack systems,',
  heroHeadlineSuffix: 'AI pipelines, and real-time hardware in production code.',
  aboutSummary:
    'Third-year ICT honours undergraduate specializing in Software Technology at the University of Sri Jayewardenepura, seeking a Software Engineering internship. Freelance Full-Stack Developer with two deployed retail business systems, hands-on RAG and computer vision integration, and embedded IoT engineering.',
  education: {
    degree: 'Bachelor of Information and Communication Technology (Honours) in Software Technology',
    institution: 'University of Sri Jayewardenepura, Sri Lanka',
    period: '2024 – Present',
    gpa: '3.78',
    standing: 'Year 3, Semester 1',
  },
  proofMetrics: [
    {
      value: '56th',
      label: 'Global Rank · IEEEXtreme 19.0',
      context: 'Among 19,000+ participants worldwide (Team SparkX)',
    },
    {
      value: '3.78',
      label: 'Honours GPA · USJ',
      context: 'BICT (Hons) Software Technology · Year 3, Semester 1',
    },
    {
      value: '1st Place',
      label: 'Cursor Buildathon 2026',
      context: 'Initial round winner · Convex Tech Stream (AltEra)',
    },
    {
      value: '2 Systems',
      label: 'Deployed Production Retail Software',
      context: 'Used daily by 7 staff across TEDDY Mobile & ClearFix Mobile',
    },
  ],
  marqueeItems: [
    'Full-Stack Architecture',
    'Production Retail ERP & POS',
    'RAG & LLM Pipelines',
    'PostgreSQL & Row-Level Security',
    'Embedded ESP8266 IoT Telemetry',
    'IEEEXtreme Top 0.3% Globally',
  ],
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'teddy-mobile-erp',
    index: '01',
    title: 'TEDDY Mobile Retail ERP',
    subtitle: 'Production retail ERP, IMEI inventory ledger, and rotating-QR workforce attendance',
    category: 'production',
    categoryLabel: 'Production System',
    period: '03/2026 – Current',
    role: 'Freelance Full-Stack Developer',
    team: 'Solo Client Delivery',
    locationOrContext: 'TEDDY Mobile · Kurunegala, Sri Lanka',
    summary:
      'Designed, engineered, and deployed a React and Supabase/PostgreSQL retail ERP that replaced manual paper-based workflows across daily store operations.',
    impactMetric: '5 Daily Staff',
    impactLabel: '3 employees freed from manual reconciliation for sales & customer service',
    highlights: [
      'Built and deployed a React, Supabase/PostgreSQL retail ERP replacing paper-based workflows; used daily by 5 staff since March 2026.',
      'Automated billing, cash reconciliation, and profit calculations, freeing 3 employees to focus on sales and customer service.',
      'Implemented IMEI-based serialized inventory, warranty and cash flow tracking, and QR/barcode stock audits.',
      'Delivered a .NET employee attendance application featuring rotating QR tokens and mobile web check-in/check-out.',
    ],
    architectureNotes: [
      'Secured end-to-end with Supabase Auth, PostgreSQL Row-Level Security (RLS), and Role-Based Access Control (RBAC).',
      'Serialized device tracking links purchase invoices, IMEI stock audits, warranty claims, and net margin reconciliation.',
      'Cross-platform attendance bridge pairs a C# (.NET) kiosk token generator with a low-latency mobile web check-in flow.',
    ],
    technologies: [
      'React 18',
      'JavaScript',
      'Vite',
      'React Router',
      'Supabase',
      'PostgreSQL',
      'Deno Edge Functions',
      'C# (.NET)',
      'RLS',
      'RBAC',
      'Chart.js',
      'Jest',
    ],
    caseStudySlug: 'teddy-mobile',
    disclaimer:
      'This is a privately commissioned client project. Source code and live application access are restricted to protect confidential business information.',
    caseStudyTitle: 'TEDDY Mobile — Transforming Manual Retail Operations into a Digital ERP System',
    caseStudyPeriod: 'March 2026 – Present',
    caseStudyDeliveryScope: 'Independent, End-to-End Client Delivery',
    caseStudyStatus: 'In Production · 5 Daily Staff',
    caseStudySections: [
      {
        heading: 'Understanding the Business Problem',
        paragraphs: [
          'When I started working with TEDDY Mobile, a mobile phone retail business, my objective was not simply to develop a software application. It was to understand how the business operated, identify inefficiencies, and determine how technology could improve its daily operations.',
          'The business relied heavily on paper-based processes to manage sales, inventory, warranties, employee attendance, and financial records. These manual workflows required significant administrative effort, reducing the time employees could dedicate to sales and customer service.',
          'Before writing any code, I analysed the existing business processes and identified several key areas for improvement:',
        ],
        bullets: [
          'Time-consuming manual billing and financial calculations.',
          'Difficulty tracking individual mobile devices and their warranty histories.',
          'Inefficient inventory verification and stock auditing.',
          'Manual cash reconciliation and profit calculations.',
          'Lack of an integrated employee attendance management system.',
          'Excessive employee time spent on repetitive administrative tasks.',
        ],
      },
      {
        heading: 'Architecting the Solution',
        paragraphs: [
          'Rather than developing separate applications for each problem, I designed a centralised retail ERP system tailored to the operational requirements of the business.',
          'My approach was to automate repetitive processes, establish a reliable central source of business data, and simplify daily workflows without introducing unnecessary complexity for employees.',
          'The system was designed around the actual business processes rather than requiring the business to adapt to a generic software solution.',
        ],
      },
      {
        heading: 'Turning Business Problems into Engineering Solutions',
        subsections: [
          {
            heading: 'Automated Billing and Financial Management',
            paragraphs: [
              'I developed an integrated billing and financial management workflow that automates transaction recording, profit calculations, and cash reconciliation.',
              'By connecting sales, purchasing, and inventory data, the system reduces manual calculations and gives management better visibility into financial performance.',
            ],
          },
          {
            heading: 'IMEI-Based Inventory Management',
            paragraphs: [
              'Unlike conventional retail inventory, mobile phones require individual device tracking.',
              'To address this, I implemented an IMEI-based serialized inventory system that connects each device to its purchase records, sales transactions, warranty history, and profit calculations.',
              'I also introduced QR and barcode-based stock auditing to simplify physical inventory verification and improve traceability.',
            ],
          },
          {
            heading: 'Employee Attendance Automation',
            paragraphs: [
              'To improve workforce management, I developed a separate C# (.NET) attendance application integrated with a mobile web check-in and check-out system.',
              'The solution uses rotating QR tokens, allowing employees to record attendance through their smartphones while reducing opportunities for QR code reuse.',
            ],
          },
          {
            heading: 'Security and Access Management',
            paragraphs: [
              'Since the system handles sensitive financial and operational data, security was incorporated into the architecture.',
              'I implemented Supabase Authentication, PostgreSQL Row-Level Security (RLS), and Role-Based Access Control (RBAC) to enforce appropriate data access based on employee responsibilities.',
            ],
          },
        ],
      },
      {
        heading: 'Business Impact',
        paragraphs: [
          'The system has been operating in a live production environment since March 2026 and is used daily by five staff members.',
          'The introduction of automated workflows reduced repetitive administrative responsibilities, allowing three employees to dedicate more of their time to sales and customer service.',
        ],
        bulletsHeading: 'Key outcomes:',
        bullets: [
          'Replaced paper-based workflows with a centralised digital platform.',
          'Reduced repetitive administrative work.',
          'Improved inventory traceability and stock auditing.',
          'Automated billing, profit calculations, and cash reconciliation.',
          'Improved visibility into business operations.',
          'Automated employee attendance recording.',
          'Enabled employees to focus more on revenue-generating activities.',
        ],
      },
      {
        heading: 'What I Learned',
        paragraphs: [
          'This project reinforced my belief that effective software engineering begins with understanding the problem rather than selecting the technology.',
          'By analysing existing workflows, identifying operational bottlenecks, and translating business requirements into technical solutions, I was able to deliver a system that provides practical value beyond its technical capabilities.',
          'For me, the success of this project is not measured by the number of features implemented or lines of code written, but by how effectively the software improves the way a real business operates.',
        ],
      },
    ],
    layoutSpan: 'wide',
    visualType: 'erp',
  },
  {
    id: 'clearfix-mobile-pos',
    index: '02',
    title: 'ClearFix Mobile Cloud POS',
    subtitle: 'Unified repair workflow, FIFO credit ledger, and auditable financial transactions',
    category: 'production',
    categoryLabel: 'Production System',
    period: '09/2026 – Current',
    role: 'Freelance Full-Stack Developer',
    team: 'Solo Client Delivery',
    locationOrContext: 'ClearFix Mobile · Kurunegala, Sri Lanka',
    summary:
      'Built and deployed a cloud-based Point of Sale and repair management platform unifying quotations, billing, parts inventory, and customer credit accounts.',
    impactMetric: '100% Auditable',
    impactLabel: 'Transactional PL/pgSQL & FIFO credit repayments used daily by 2 staff',
    highlights: [
      'Built and deployed a cloud-based POS using React, TypeScript, and Supabase/PostgreSQL; used daily by 2 staff since September 2026.',
      'Unified device repairs, customer quotations, billing, parts inventory, and credit account management in a single operational interface.',
      'Engineered PL/pgSQL stored procedures and Deno Edge Functions for atomic financial transactions, FIFO credit repayments, and immutable audit logging.',
    ],
    architectureNotes: [
      'Database-level financial integrity via PL/pgSQL transactions prevents partial ledger writes during billing and repayment allocation.',
      'RBAC and Row-Level Security isolate cashier operations from administrative pricing and audit views.',
      'Deno Edge Functions execute sensitive settlement rules server-side with full audit trails.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'PL/pgSQL',
      'Deno Edge Functions',
      'Row-Level Security',
    ],
    disclaimer: 'Private client project — source code and live link cannot be publicly shared.',
    caseStudySlug: 'clearfix-mobile',
    layoutSpan: 'feature',
    visualType: 'pos',
  },
  {
    id: 'coco-care',
    index: '03',
    title: 'Coco Care',
    subtitle: 'AI-powered coconut farming platform with source-cited RAG and leaf disease vision',
    category: 'ai',
    categoryLabel: 'AI & Data Platform',
    period: '07/2026 – 08/2026',
    role: 'Backend Developer & Team Coordinator',
    team: 'Team of 5',
    locationOrContext: 'Agricultural AI Platform · Sri Lanka',
    summary:
      'Engineered an end-to-end agricultural intelligence backend combining Gemini-embedded pgvector RAG, Groq inference, and Azure Custom Vision disease detection.',
    impactMetric: 'Source-Cited RAG',
    impactLabel: 'CRI-grounded farming guidance + officer-verified outbreak mapping',
    highlights: [
      'Built a RAG chatbot using Gemini embeddings, PostgreSQL/pgvector, and Groq, delivering source-cited coconut farming guidance from Coconut Research Institute (CRI) documents.',
      'Developed Node.js, Express.js, and TypeScript REST APIs integrated with Azure Custom Vision for automated coconut leaf disease detection.',
      'Integrated field disease reporting, agricultural officer verification, geospatial outbreak mapping, weather forecasts, and role-based dashboards.',
      'Automated backend API testing with Jest and Supertest while coordinating team tasks and delivery milestones.',
    ],
    architectureNotes: [
      'Vector search pipeline chunks and embeds authoritative CRI agronomic manuals into PostgreSQL/pgvector with strict citation metadata.',
      'Express/TypeScript API layer orchestrates image uploads to Azure Custom Vision and routes flagged cases into officer verification queues.',
      'Automated Jest + Supertest integration suite validates auth boundaries, RAG endpoints, and outbreak reporting workflows.',
    ],
    technologies: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'PostgreSQL',
      'pgvector',
      'Gemini',
      'Groq',
      'Azure Custom Vision',
      'Jest',
      'Supertest',
    ],
    repoUrl: 'https://github.com/pathum-sb/Coco-care',
    demoUrl: 'https://d2qjqi3wenjlo5.cloudfront.net',
    caseStudySlug: 'coco-care',
    layoutSpan: 'compact',
    visualType: 'rag',
  },
  {
    id: 'altera-simulation',
    index: '04',
    title: 'AltEra',
    subtitle: 'AI-powered alternative history simulation and museum artifact recognition platform',
    category: 'ai',
    categoryLabel: 'AI & Simulation',
    period: '2026',
    role: 'Backend Developer, AI Integration & Team Coordinator',
    team: 'Team of 4',
    locationOrContext: 'Cursor Buildathon 2026 · 1st Place Initial Round',
    summary:
      'Won 1st place in the initial round of the Convex Tech Stream at Cursor Buildathon 2026 with a persistent branching-timeline historical simulation engine.',
    impactMetric: '1st Place',
    impactLabel: 'Convex Tech Stream initial round winner · Cursor Buildathon 2026',
    highlights: [
      'Won 1st place in the initial round of the Convex Tech Stream at Cursor Buildathon 2026.',
      'Developed reactive Convex backend logic and integrated Groq LLMs to generate coherent, branching alternative-history timelines and narratives.',
      'Integrated AI Vision for museum artifact recognition and dynamic historical context generation.',
      'Implemented persistent simulation state with Next.js/React frontend integration while coordinating task allocation across a 4-person team.',
    ],
    architectureNotes: [
      'Reactive Convex data model persists divergent timeline nodes, causal branches, and user decision trees in real time.',
      'Structured Groq LLM prompts preserve historical continuity across multi-turn divergence events.',
      'Multimodal AI Vision workflow identifies museum artifacts and anchors generated narratives to tangible physical history.',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Convex',
      'Groq',
      'AI Vision',
    ],
    repoUrl: 'https://github.com/pathum-sb/altera',
    demoUrl: 'https://youtu.be/uXwTIhtESJk',
    demoLabel: 'Demo Video Available',
    caseStudySlug: 'altera',
    layoutSpan: 'compact',
    visualType: 'timeline',
  },
  {
    id: 'smart-worker-helmet',
    index: '05',
    title: 'SmartGuard Helmet',
    subtitle: 'IoT-based worker safety monitoring system with ESP8266 firmware and live telemetry',
    category: 'iot',
    categoryLabel: 'IoT & Embedded',
    period: '04/2026 – 05/2026',
    role: 'Embedded Systems & Frontend Developer',
    team: 'Team of 5',
    locationOrContext: 'Hardware-to-Cloud Safety Telemetry',
    summary:
      'Engineered Arduino C++ firmware on ESP8266 hardware and contributed to a live React/TypeScript safety monitoring dashboard for construction site hazard detection.',
    impactMetric: 'Real-Time SOS',
    impactLabel: 'Automated fall, heat & low-light hazard detection over live Socket.IO telemetry',
    highlights: [
      'Developed Arduino C++ firmware for ESP8266 microcontrollers to sample sensor readings, evaluate safety thresholds, and transmit real-time telemetry.',
      'Implemented automated fall detection, excessive heat monitoring, and low-light condition alerts alongside manual emergency SOS notifications.',
      'Contributed to a React/TypeScript dashboard for live sensor monitoring, worker location tracking, and time-series visualization.',
      'Assisted with circuit design, physical sensor integration, and end-to-end hardware validation testing.',
    ],
    architectureNotes: [
      'Edge threshold processing on ESP8266 minimizes alert latency during fall or heat-stroke events before streaming payloads to Node.js.',
      'Socket.IO bi-directional channel pushes live telemetry and emergency SOS states to site supervisors while persisting history in MongoDB.',
      'Unit and integration behaviors verified with Jest across the telemetry ingestion layer.',
    ],
    technologies: [
      'ESP8266',
      'Arduino C++',
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Jest',
    ],
    repoUrl: 'https://github.com/pathum-sb/Smart-Construction-Helmet',
    demoUrl: 'https://youtu.be/kC_5d1YtUyg',
    demoLabel: 'Demo Video Available',
    caseStudySlug: 'smart-helmet',
    layoutSpan: 'feature',
    visualType: 'iot',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-teddy-mobile',
    index: '01',
    role: 'Freelance Full-Stack Developer',
    client: 'TEDDY Mobile (Client Project)',
    location: 'Kurunegala, Sri Lanka',
    period: '03/2026 – Current',
    summary:
      'Replaced legacy paper-based store operations with a production React and Supabase/PostgreSQL ERP plus a .NET attendance suite used daily by 5 staff.',
    bullets: [
      'Built and deployed a React, Supabase/PostgreSQL retail ERP replacing paper-based workflows; used daily by 5 staff since March 2026.',
      'Automated billing, cash reconciliation, and profit calculations, freeing 3 employees for sales and customer service.',
      'Implemented IMEI-based inventory, warranty and cash flow tracking, QR/barcode stock audits, and a .NET employee attendance app with rotating QR tokens and mobile web check-in/out.',
      'Secured the system using Supabase Auth, Row-Level Security (RLS), and RBAC.',
    ],
    linkedProjectId: 'teddy-mobile-erp',
  },
  {
    id: 'exp-clearfix-mobile',
    index: '02',
    role: 'Freelance Full-Stack Developer',
    client: 'ClearFix Mobile (Client Project)',
    location: 'Kurunegala, Sri Lanka',
    period: '09/2026 – Current',
    summary:
      'Architected and deployed a cloud-based POS and repair credit system backed by atomic PL/pgSQL transactions and Deno Edge Functions.',
    bullets: [
      'Built and deployed a cloud-based POS using React, TypeScript, and Supabase/PostgreSQL; used daily by 2 staff since September 2026.',
      'Unified repairs, quotations, billing, inventory, and credit management with RBAC/RLS security, PL/pgSQL, and Deno Edge Functions for financial transactions, FIFO repayments, and audit logging.',
    ],
    linkedProjectId: 'clearfix-mobile-pos',
  },
];

export const APPROACH_PHASES: ApproachPhase[] = [
  {
    index: '01',
    title: 'Data Integrity & Security',
    summary:
      'Modeling relational domains first with PostgreSQL constraints, PL/pgSQL transactions, Row-Level Security, and role-based access before writing UI.',
    focus: 'PostgreSQL · PL/pgSQL · RLS & RBAC',
  },
  {
    index: '02',
    title: 'Production Full-Stack Delivery',
    summary:
      'Building fast, maintainable React, Next.js, and TypeScript interfaces paired with resilient Node.js, Convex, and Deno Edge backends.',
    focus: 'React · TypeScript · REST & Edge Functions',
  },
  {
    index: '03',
    title: 'Grounded AI Integration',
    summary:
      'Embedding real domain knowledge via Gemini embeddings, pgvector retrieval, Groq inference, and computer vision models with verifiable outputs.',
    focus: 'RAG · pgvector · Groq · Azure Custom Vision',
  },
  {
    index: '04',
    title: 'Verification & Hardware Craft',
    summary:
      'Validating APIs with Jest and Supertest and bridging physical ESP8266 C++ sensor telemetry directly to live operational dashboards.',
    focus: 'Jest · Supertest · ESP8266 · Socket.IO',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    description: 'Core application, database, desktop, and embedded systems languages.',
    skills: [
      'JavaScript',
      'TypeScript',
      'Python',
      'C++ (Arduino)',
      'C# (.NET)',
      'SQL',
    ],
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full Stack & Databases',
    description: 'Frontend frameworks, backend APIs, realtime communication, and databases.',
    skills: [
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
    ],
  },
  {
    id: 'ai-data',
    index: '03',
    title: 'AI & Data',
    description: 'Retrieval-augmented generation and LLM-powered workflows.',
    skills: [
      'RAG pipelines',
      'LLM integration',
    ],
  },
  {
    id: 'practices',
    index: '04',
    title: 'Tools & Cloud',
    description: 'Version control, operating systems, UI design, and cloud infrastructure.',
    skills: [
      'Git & GitHub',
      'Linux',
      'Figma',
      'AWS',
    ],
  },
];

export const RECOGNITIONS: RecognitionItem[] = [
  {
    id: 'ieeextreme-19',
    category: 'honour',
    title: 'IEEEXtreme 19.0 Programming Competition — 56th Global Rank',
    organization: 'IEEE · Team SparkX',
    period: '10/2025',
    detail:
      'Team of 2 ranked 56th globally among 19,000+ participants in the premier 24-hour global competitive programming contest.',
    credentialLabel: 'Official IEEE Certificate',
  },
  {
    id: 'cursor-buildathon',
    category: 'honour',
    title: '1st Place — Convex Tech Stream (Initial Round)',
    organization: 'Cursor Buildathon 2026',
    period: '2026',
    detail:
      'Awarded 1st place for AltEra, an AI-powered alternative history simulation and museum artifact recognition platform built with Convex and Groq.',
    credentialLabel: 'Competition Winner',
  },
  {
    id: 'github-foundations',
    category: 'certification',
    title: 'GitHub Foundations Certificate',
    organization: 'GitHub',
    period: '06/2025 – 06/2028',
    detail:
      'Verified industry credential covering Git workflows, collaborative software development, repositories, and automation.',
    credentialLabel: 'Verified Credential',
  },
  {
    id: 'uom-python',
    category: 'certification',
    title: 'Python for Beginners',
    organization: 'University of Moratuwa',
    period: 'Certified',
    detail:
      'Foundational programming structures, problem solving, and scripting in Python.',
    credentialLabel: 'University Certificate',
  },
  {
    id: 'uom-web-design',
    category: 'certification',
    title: 'Web Design for Beginners',
    organization: 'University of Moratuwa',
    period: 'Certified',
    detail:
      'Core web engineering standards spanning semantic HTML5, responsive CSS3, and interactive JavaScript.',
    credentialLabel: 'University Certificate',
  },
  {
    id: 'r10-design-team',
    category: 'volunteering',
    title: 'Region-10 Design Team Member — IEEEXtreme 19.0',
    organization: 'IEEE Region 10 (Asia-Pacific)',
    period: '10/2025',
    detail:
      'Contributed visual design and communications across the Asia-Pacific region for IEEEXtreme 19.0.',
    credentialLabel: 'IEEE R10 Credential',
  },
  {
    id: 'japura-xtreme',
    category: 'volunteering',
    title: 'Designing and Marketing Team Member — Japura Xtreme 2.0',
    organization: 'IEEE CS Student Branch Chapter, University of Sri Jayewardenepura',
    period: '09/2025',
    detail:
      'Led visual design and outreach campaigns for the university competitive programming competition.',
    credentialLabel: 'Chapter Certificate',
  },
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Dr. Nalaka Lankasena',
    title: 'Senior Lecturer (Grade I)',
    institution: 'University of Sri Jayewardenepura',
    qualifications:
      'B.Sc. (Colombo), Pg.Dip. (Colombo), M.Sc. (Moratuwa), Ph.D. (Colombo), MCS (SL), MCIM (UK)',
    email: 'nalaka@sjp.ac.lk',
  },
  {
    name: 'Ms. K.K. Upeksha Madhu Hansani',
    title: 'Lecturer (On-Contract)',
    institution: 'University of Sri Jayewardenepura',
    qualifications:
      'BICT (Hons) (Sri Jayewardenepura), PGDE in IT (SLIIT), MSc in IT (SLIIT)',
    email: 'upekshahansani@sjp.ac.lk',
  },
];
