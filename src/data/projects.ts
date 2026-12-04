import previewManifest from "./preview-manifest.json";

export type ProjectCategory = "Frontend" | "Backend" | "Full stack" | "Mobile";

export type ProjectKind = "live" | "archived" | "private";

export interface ProjectPreviewAssets {
  desktop?: string;
  desktopFull?: string;
  mobile?: string;
  mobileFull?: string;
  videoMp4?: string;
  videoWebm?: string;
  poster?: string;
  embedAllowed?: boolean;
  capturedAt?: string;
  captureNote?: string;
}

export interface MobileStoreLinks {
  appStore?: string;
  googlePlay?: string;
  icon?: string;
  note?: string;
}

export interface Project {
  slug: string;
  /** Three-letter code shown on the projects board */
  code: string;
  title: string;
  domain?: string;
  url?: string;
  kind: ProjectKind;
  flagship?: boolean;
  categories: ProjectCategory[];
  /** Concise 2-line factual description of what the product is */
  whatItIs: string;
  /** Verified 1-line summary of what David built (sourced directly from CV / brief) */
  whatIBuilt?: string;
  stack: string[];
  /** David's own product (shown in the founder spotlight). */
  founder?: boolean;
  /** Verified factual highlight or metric */
  highlight?: string;
  /** Architecture nodes for archived / private case-study diagrams */
  architectureFlow?: string[];
  storeLinks?: MobileStoreLinks;
  captureWarmup?: boolean;
  captureTimeoutMs?: number;
  preview?: ProjectPreviewAssets;
}

const RAW_PROJECTS: Project[] = [
  // ---------------------------------------------------------------------------
  // FLAGSHIP (5)
  // ---------------------------------------------------------------------------
  {
    slug: "nsib",
    code: "NSB",
    title: "NSIB",
    domain: "nsib.gov.ng",
    url: "https://nsib.gov.ng",
    kind: "live",
    flagship: true,
    categories: ["Frontend", "Full stack"],
    whatItIs:
      "Official federal website for Nigeria's Safety Investigation Bureau — covering aviation, maritime, and rail safety investigations, operations centre updates, publications, events, learning portal, and incident reporting.",
    // TODO(confirm): Confirm exact tech stack & additional scope details for NSIB if you want them listed.
    whatIBuilt:
      "Built the public federal web platform, responsive interface architecture, and multi-sector reporting & publications experience.",
    stack: ["Next.js", "TypeScript", "Public Sector", "Responsive Web"],
    highlight: "Federal Aviation, Maritime & Rail Agency",
  },
  {
    slug: "liftby4west",
    code: "LFT",
    title: "LiftBy4West",
    domain: "lift.4westaero.com",
    url: "https://lift.4westaero.com",
    kind: "live",
    flagship: true,
    categories: ["Full stack", "Mobile"],
    whatItIs:
      "Door-to-door airport luggage delivery across Nigerian cities — home pickup, airport check-in, and delivery to hotel or office with 4-digit PIN handoff verification, live GPS tracking, in-app chat, and LIFT Pass subscriptions.",
    whatIBuilt:
      "Led end-to-end engineering: React Native (Expo) passenger & driver apps, web platform, admin & staff portals, real-time WebSocket GPS tracking, BullMQ/Redis workers, ticketing, and Paystack payments.",
    stack: [
      "React Native",
      "Expo",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Google Maps",
      "Paystack",
    ],
    highlight: "Web + iOS + Android + Live GPS + 4-Digit PIN Handoffs",
    storeLinks: {
      appStore: "https://apps.apple.com/app/id6799980346",
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.liftby4west.app",
      // TODO(confirm): Confirm if LiftBy4West driver app has a public store URL or runs via web (/driver/jobs).
      note: "Passenger app live on Apple App Store & Google Play.",
    },
  },
  {
    slug: "naape",
    code: "NAP",
    title: "NAAPE",
    domain: "naape.ng",
    url: "https://naape.ng",
    kind: "live",
    flagship: true,
    categories: ["Full stack", "Mobile"],
    whatItIs:
      "Digital member platform for the National Association of Aircraft Pilots and Engineers — member authentication, dues management, aviation news, events, publications, gallery, and member portal.",
    whatIBuilt:
      "Built the full web member platform and React Native mobile app serving 3,000+ licensed pilots and aircraft engineers across Nigeria.",
    stack: ["React Native", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    highlight: "3,000+ Aviation Professionals",
    storeLinks: {
      // TODO(confirm): Add NAAPE Apple App Store URL when available.
      googlePlay:
        "https://play.google.com/store/apps/details?id=ng.naape.app",
      note: "Live on Google Play (iOS App Store link pending confirmation).",
    },
  },
  {
    slug: "mentis",
    code: "MNT",
    title: "Mentis",
    domain: "mentis.ng",
    url: "https://mentis.ng",
    kind: "live",
    flagship: true,
    categories: ["Full stack", "Frontend"],
    whatItIs:
      "Mental health and wellbeing platform for Nigeria connecting individuals and organisations with licensed counsellors, self-paced courses, private wellbeing check-ins, and workplace training.",
    whatIBuilt:
      "Engineered the NDPR-conscious web platform, self-paced wellbeing flows, licensed provider discovery, and private check-in experience.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    highlight: "Licensed Counsellors + Private Check-Ins + Courses",
  },
  {
    slug: "heritage-property",
    code: "HPI",
    title: "Heritage Property & Investment",
    domain: "heritagepropertyinvestment.com",
    url: "https://www.heritagepropertyinvestment.com",
    kind: "live",
    flagship: true,
    categories: ["Full stack"],
    whatItIs:
      "Real estate marketplace for residential and commercial rentals and sales across Nigeria, connecting seekers with verified property listings, agent profiles, enquiries, and Paystack payments.",
    whatIBuilt:
      "Built the full-stack property marketplace with multi-criteria property search, verified listings, agent portals, enquiry workflows, and Paystack checkout.",
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Paystack"],
    highlight: "Verified Listings + Agent Profiles + Paystack",
  },
  {
    slug: "laumga-mandate",
    code: "LMG",
    title: "LAUMGA Payment Mandates",
    domain: "laumgafoundation.org",
    url: "https://www.laumgafoundation.org/membership",
    kind: "live",
    flagship: true,
    categories: ["Full stack", "Backend"],
    whatItIs:
      "Monthly giving for the LAUMGA alumni foundation. Supporters pick a pledge tier (Supporter, Builder or Guardian), approve a bank mandate once, and their pledge is then debited from their bank account every month.",
    whatIBuilt:
      "Built the payment mandate system: bank-linked mandates, a daily job that queues one payment per due mandate, double-charge protection, retries for failed debits, and reconciliation reports.",
    // TODO(confirm): Add the real stack once confirmed: backend language/framework,
    // database, job queue, and the bank or payment provider behind the mandates.
    // The tags below describe what the system does, not the technology.
    stack: ["Recurring payments", "Bank mandates", "Scheduled jobs", "Job queue", "Reconciliation"],
    highlight: "Monthly Pledges · Bank Mandates · Reconciliation",
  },

  // ---------------------------------------------------------------------------
  // MORE WITH LIVE LINKS (7)
  // ---------------------------------------------------------------------------
  {
    slug: "workby4west",
    code: "WBW",
    title: "Workby4West",
    domain: "workby4west.vercel.app",
    url: "https://workby4west.vercel.app",
    kind: "live",
    categories: ["Full stack"],
    whatItIs:
      "Artisan marketplace enabling households and businesses to discover, book, and pay vetted local service providers with structured workflows.",
    whatIBuilt:
      "Built the full-stack marketplace web experience, service discovery, booking flows, and payment integrations.",
    stack: ["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "Paystack"],
    highlight: "On-Demand Artisan Marketplace",
  },
  {
    slug: "cleanfreaks",
    code: "CLF",
    title: "CleanFreaks",
    domain: "cleanfreaks.vercel.app",
    url: "https://cleanfreaks.vercel.app",
    kind: "live",
    categories: ["Full stack", "Frontend"],
    whatItIs:
      "Cleaning-service booking platform with recurring subscription tiers, service scheduling, and online checkout.",
    whatIBuilt:
      "Built the booking frontend, subscription tier flows, and integrated Paystack payment workflows.",
    stack: ["Next.js", "React", "TypeScript", "Paystack"],
    highlight: "Subscription Tiers + Paystack Booking",
  },
  {
    slug: "ncmm-artifact-system",
    code: "NCM",
    title: "NCMM Artifact System",
    domain: "nigeria-artifact-system.vercel.app",
    url: "https://nigeria-artifact-system.vercel.app",
    kind: "live",
    categories: ["Full stack", "Frontend"],
    whatItIs:
      "Official website, web portal, and museum artifact cataloguing system for Nigeria's National Commission for Museums and Monuments.",
    whatIBuilt:
      "Built the public website, digital web portal, and museum artifact management system using Next.js, PHP, and Laravel.",
    stack: ["Next.js", "PHP", "Laravel", "TypeScript", "SQL"],
    highlight: "National Museum Digital Portal",
  },
  {
    slug: "cnxigov",
    code: "CNX",
    title: "CNXIGOV",
    domain: "cnxigov.com",
    url: "https://cnxigov.com",
    kind: "live",
    categories: ["Full stack"],
    whatItIs:
      "Government ERP platform digitising paper-based workflows, internal communications, and administration for Nigerian public institutions.",
    // TODO(confirm): Confirm if you want additional IGOV data-architecture scope listed alongside email engine & React client.
    whatIBuilt:
      "Built the custom SMTP/IMAP email engine, React client, and async Scikit-Learn spam classifier blocking 92% of spam.",
    stack: ["React", "FastAPI", "SMTP/IMAP", "Scikit-Learn", "Redis"],
    highlight: "Government ERP + 92% ML Spam Filter",
  },
  {
    slug: "email-engine",
    code: "EML",
    title: "Email Engine",
    domain: "email-engine-seven.vercel.app",
    url: "https://email-engine-seven.vercel.app",
    kind: "live",
    categories: ["Backend", "Full stack"],
    whatItIs:
      "Stateless email client over custom SMTP/IMAP with AI-powered drafting and thread summaries, JWT + AES-encrypted credentials, and ML spam filtering.",
    whatIBuilt:
      "Engineered the FastAPI SMTP/IMAP gateway, AES-encrypted JWT session layer, Gemini drafting/summaries, and self-trained Scikit-Learn classifier blocking 92% of spam.",
    stack: ["FastAPI", "IMAP/SMTP", "Gemini", "Scikit-Learn", "AES/JWT"],
    highlight: "92% Spam Blocked · Stateless SMTP/IMAP",
  },
  {
    slug: "system-design-generator",
    code: "SDG",
    title: "AI System Design Generator",
    domain: "system-design-generator.onrender.com",
    url: "https://system-design-generator.onrender.com",
    kind: "live",
    categories: ["Backend", "Full stack"],
    whatItIs:
      "Turns plain-English product prompts into system architecture diagrams, ER models, flowcharts, and exportable JSON configs backed by a RAG pipeline over uploaded docs.",
    whatIBuilt:
      "Built the FastAPI + LangChain RAG pipeline over FAISS vector indices with Gemini/OpenAI diagram synthesis — cutting architecture planning time by 75%.",
    stack: ["FastAPI", "Next.js", "LangChain", "Gemini", "OpenAI", "FAISS"],
    highlight: "75% Planning Time Cut · RAG + FAISS",
    captureWarmup: true,
    captureTimeoutMs: 95_000,
  },
  {
    slug: "testis",
    code: "TST",
    title: "Testis Dev",
    domain: "testis.dev",
    url: "https://testis.dev",
    kind: "live",
    flagship: true,
    founder: true,
    categories: ["Full stack", "Backend"],
    whatItIs:
      "My startup: an AI QA agent that reads what your app should do, then signs in, clicks, types, calls your API and runs your CLI like a person, and reports every bug with the steps, the exact text on screen and a screenshot.",
    whatIBuilt:
      "Founder & lead engineer. Built the tester (web, API and CLI), the published npm CLI, the GitHub Action, issue filing to GitHub, Jira and Linear, the web platform and dashboard.",
    stack: ["TypeScript", "Node.js", "Playwright", "Chromium", "npm CLI", "GitHub Actions", "MCP"],
    highlight: "Founder · My startup",
  },

  // ---------------------------------------------------------------------------
  // ARCHIVED (No live link — architecture case study)
  // ---------------------------------------------------------------------------
  {
    slug: "video-conferencing-api",
    code: "VCA",
    title: "Video Conferencing API",
    kind: "archived",
    categories: ["Backend"],
    whatItIs:
      "Real-time WebRTC conferencing platform built from scratch without third-party video SDKs, featuring room signalling, Linux media routing, Spitch speech-to-text, and Gemini automatic meeting summaries.",
    whatIBuilt:
      "Architected FastAPI room lifecycle APIs, WebSocket signalling relays, Janus media server orchestration, Redis participant state, and automated AI meeting summaries.",
    stack: ["FastAPI", "Janus", "WebSockets", "Redis", "Spitch STT", "Gemini"],
    highlight: "Archived · Zero Third-Party Video SDK",
    architectureFlow: [
      "WebRTC Clients",
      "FastAPI + WS Signalling",
      "Janus Media Server",
      "Redis Room State",
      "Spitch STT -> Gemini Summary",
    ],
  },

  // ---------------------------------------------------------------------------
  // PRIVATE DEPLOYMENTS (Case-study cards only — no internal screenshots)
  // ---------------------------------------------------------------------------
  {
    slug: "galaxy-backbone-audit",
    code: "GBA",
    title: "Galaxy Backbone Internal Audit System",
    kind: "private",
    categories: ["Full stack", "Frontend"],
    whatItIs:
      "Enterprise internal audit management system for Nigeria's federal digital infrastructure agency with fine-grained dynamic RBAC across every view and endpoint.",
    whatIBuilt:
      "Led a 3-person engineering team building the Next.js + Node/Express + SQL Server (Prisma) + Redis platform and a dynamic frontend permission hook evaluating 80+ permission slugs across 107 endpoints with zero hardcoded role checks.",
    stack: ["Next.js", "Node.js", "Express", "TypeScript", "SQL Server", "Prisma", "Redis"],
    highlight: "80+ Permission Slugs · 107 API Endpoints · 3-Person Lead",
    architectureFlow: [
      "Next.js usePermission(slug)",
      "Express RBAC Guard",
      "107 Audited Endpoints",
      "Redis Cache + SQL Server",
    ],
  },
  {
    slug: "crm-lms-suite",
    code: "CRM",
    title: "Enterprise CRM, LMS & Access-Control Systems",
    kind: "private",
    categories: ["Full stack"],
    whatItIs:
      "Production operational suites built at Hikey & Connexxion: sales pipeline CRM, course/certificate LMS (including CNXSchoolRO for displaced students), automated bank payment mandates, and scannable event access cards.",
    whatIBuilt:
      "Designed schemas, APIs, dashboards, automated certificate generation, recurring payment mandate lifecycles, and duplicate-blocking QR/card check-in scanners.",
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ"],
    highlight: "CRM · LMS · Payment Mandates · Event Access Cards",
    architectureFlow: [
      "Admin & Learner Portals",
      "Workflow & Mandate APIs",
      "BullMQ Async Workers",
      "PostgreSQL + Reconciliation",
    ],
  },
  {
    slug: "suez-enterprise-suite",
    code: "SEZ",
    title: "Suez ERP, CRM, Gas Monitoring & AI Trading Bot",
    kind: "private",
    categories: ["Full stack", "Backend"],
    whatItIs:
      "Internal industrial software ecosystem at Suez Electric spanning company ERP/CRM operations, real-time gas measurement telemetry reporting, and automated Python trading with risk analysis.",
    whatIBuilt:
      "Building the Next.js/Node.js/TypeScript ERP & CRM, Laravel gas-monitoring telemetry system, and Python automated trade execution & risk engine.",
    stack: ["Next.js", "Node.js", "TypeScript", "PHP", "Laravel", "Python"],
    highlight: "ERP + CRM + Telemetry + Automated Risk Bot",
    architectureFlow: [
      "Ops ERP/CRM UI",
      "Telemetry Ingestion (Laravel)",
      "Python Risk & Trade Engine",
      "Reporting & Alerts",
    ],
  },
  {
    slug: "ai-tutor-and-face-attendance",
    code: "AIT",
    title: "AI Curriculum RAG Library & Face-Recognition Attendance",
    kind: "private",
    categories: ["Backend"],
    whatItIs:
      "Applied AI production systems: a Nigerian school curriculum RAG tutoring library with custom client chatbot fine-tuning, plus on-site hardware-linked biometric attendance.",
    whatIBuilt:
      "Engineered LangChain + Gemini RAG pipelines (+87% subject accuracy over base model) and an OpenCV + FastAPI face-recognition attendance service improving on-site punctuality by 90% in month one.",
    stack: ["LangChain", "Gemini API", "OpenCV", "FastAPI", "Python", "pgvector"],
    highlight: "+87% RAG Accuracy · +90% On-Site Punctuality",
    architectureFlow: [
      "Curriculum Docs / Camera Feed",
      "Vector RAG / OpenCV Pipeline",
      "FastAPI Inference Service",
      "Real-Time Attendance & Tutor API",
    ],
  },
];

export const PROJECTS: Project[] = RAW_PROJECTS.map((project) => ({
  ...project,
  preview:
    (previewManifest as Record<string, ProjectPreviewAssets>)[project.slug] ??
    project.preview,
}));

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.flagship);
export const LIVE_PROJECTS = PROJECTS.filter((p) => p.kind === "live");
export const CASE_STUDY_PROJECTS = PROJECTS.filter((p) => p.kind !== "live");
