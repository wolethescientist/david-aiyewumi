export const SITE_CONFIG = {
  name: "David Aiyewumi",
  nickname: "Wole",
  role: "Full-Stack & Mobile Engineer",
  location: "Abuja, Nigeria",
  availability: "Open to remote roles worldwide",
  experienceYears: "3+ years",
  education: {
    degree: "B.Sc. Cyber Security, First Class Honours",
    school: "Bingham University",
    location: "Karu, Nasarawa State",
    year: "2024",
  },
  url: "https://david-aiyewumi.vercel.app",
  email: "davidaiyewumi1@gmail.com",
  linkedin: "https://linkedin.com/in/david-aiyewumi",
  github: "https://github.com/wolethescientist",
  whatsapp: "https://wa.me/2349169815001",
  phoneDisplay: "+234 916 981 5001",
  cvPath: "/David-Aiyewumi-CV-Frontend.pdf",
} as const;

export const NAV_LINKS = [
  { label: "Flagship", href: "#featured" },
  { label: "All Work", href: "#work" },
  { label: "Mobile", href: "#mobile" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
}

/** 100% verified metrics drawn directly from David's CV & shipped products */
export const HERO_METRICS: VerifiedMetric[] = [
  {
    value: "3+",
    label: "Years Shipping",
    context: "Production web, mobile & backend systems",
  },
  {
    value: "80%",
    label: "API Latency Cut",
    context: "Redis caching + BullMQ async workers",
  },
  {
    value: "3,000+",
    label: "Active Members",
    context: "NAAPE web portal & React Native apps",
  },
  {
    value: "107",
    label: "Secured Endpoints",
    context: "80+ RBAC permissions at Galaxy Backbone",
  },
  {
    value: "92%",
    label: "Spam Blocked",
    context: "Custom Scikit-Learn ML email classifier",
  },
];

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Suez Electric Limited",
    role: "Software Engineer",
    period: "Sep 2026 – Present",
    location: "Abuja, Nigeria",
    current: true,
    summary:
      "Architecting core operational enterprise platforms, federal museum software, telemetry systems, and automated Python trading infrastructure.",
    highlights: [
      "Building the company's internal ERP & CRM platform in Next.js, Node.js, and TypeScript for day-to-day operations.",
      "Built the official website, web portal, and museum artifact management system for NCMM using PHP, Laravel, and Next.js.",
      "Building a real-time gas monitoring telemetry platform in PHP and Laravel for measurement tracking and reporting.",
      "Building an automated AI trading and risk-analysis bot in Python.",
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "PHP", "Laravel", "Python"],
  },
  {
    company: "Hikey Limited",
    role: "Full-Stack Engineer",
    period: "Dec 2024 – Present",
    location: "Abuja, Nigeria",
    current: true,
    summary:
      "Technical lead across flagship web, mobile, and federal enterprise platforms — from airport logistics and aviation member apps to high-security RBAC audit systems.",
    highlights: [
      "Led end-to-end development of LiftBy4West: passenger & driver mobile apps, web platform, admin/staff portals, live Google Maps tracking, 4-digit PIN handoffs, Paystack payments, and ticketing.",
      "Cut API latency by 80% by introducing Redis caching and offloading heavy jobs to BullMQ workers on AWS EC2, Docker, Nginx, and GitHub Actions CI/CD.",
      "Led a 3-person team building Galaxy Backbone's Internal Audit Management System (Next.js, Node.js, Express, SQL Server/Prisma, Redis) spanning 80+ permissions and 107 API endpoints.",
      "Built NAAPE (3,000+ members), IGOV government ERP, NSIB federal portal, Mentis, Heritage Property, Workby4West, CleanFreaks, plus custom CRM, LMS, payment-mandate, and scannable event access-card systems.",
    ],
    stack: [
      "React Native (Expo)",
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "BullMQ",
      "AWS",
      "Docker",
    ],
  },
  {
    company: "Connexxion Group",
    role: "Full-Stack Engineer",
    period: "Jul 2025 – Aug 2026",
    location: "Abuja, Nigeria",
    summary:
      "Engineered real-time media systems, custom email infrastructure, production AI/RAG pipelines, and hardware-connected computer vision applications.",
    highlights: [
      "Built a video conferencing platform from scratch on FastAPI + Linux media server (Janus) with Spitch speech-to-text and Gemini automatic meeting summaries.",
      "Engineered the CNXIGOV government ERP email engine: custom SMTP/IMAP, React client, and a Scikit-Learn spam classifier blocking 92% of spam on async workers.",
      "Built a LangChain + Gemini RAG AI tutoring library for the full Nigerian school curriculum achieving 87% higher subject accuracy over the base model, plus CNXSchoolRO LMS for displaced students.",
      "Cut API latency by 50% across FastAPI & Next.js services, and deployed an OpenCV + FastAPI face-recognition attendance system that improved on-site punctuality by 90% in month one.",
    ],
    stack: [
      "FastAPI",
      "Python",
      "Next.js",
      "React",
      "LangChain",
      "Gemini API",
      "Scikit-Learn",
      "OpenCV",
      "WebSockets",
      "Redis",
    ],
  },
  {
    company: "Bluechips Technologies",
    role: "Data Scientist Intern",
    period: "Apr 2023 – Oct 2023",
    location: "Abuja, Nigeria",
    summary:
      "Applied predictive machine learning and analytics engineering to regional power grid forecasting and operational telemetry.",
    highlights: [
      "Built Scikit-Learn models predicting regional energy consumption at 97% accuracy, informing resource reallocation and improving efficiency by 15%.",
      "Cleaned and indexed a 10,000+ record database (cutting query time by 30%) and delivered 5 real-time Power BI energy-grid monitoring dashboards.",
    ],
    stack: ["Python", "Scikit-Learn", "SQL", "Power BI"],
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "cobalt" | "cyan" | "violet" | "emerald";
  skills: string[];
}

/** 100% verified skill matrix from David-Aiyewumi-CV12.pdf */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    subtitle: "Fluid web apps and App Store / Google Play native experiences",
    accent: "cyan",
    skills: [
      "React",
      "Next.js",
      "React Native (Expo)",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Motion / GSAP",
    ],
  },
  {
    id: "backend-apis",
    title: "Backend, APIs & Queues",
    subtitle: "Low-latency APIs, real-time sockets, and resilient background workers",
    accent: "cobalt",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "Python",
      "PHP",
      "Laravel",
      "Go",
      "Prisma",
      "SQLAlchemy",
      "BullMQ",
      "Celery",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    id: "data-ai",
    title: "Data, Caching & Applied AI",
    subtitle: "Relational & vector databases, RAG pipelines, and ML classifiers",
    accent: "violet",
    skills: [
      "PostgreSQL",
      "SQL Server",
      "MongoDB",
      "Redis",
      "pgvector",
      "Qdrant",
      "SQL",
      "LangChain",
      "RAG Pipelines",
      "OpenAI API",
      "Gemini API",
      "Scikit-Learn",
      "OpenCV",
    ],
  },
  {
    id: "infra-delivery",
    title: "Testing, Delivery & Integrations",
    subtitle: "Cloud deployments, CI/CD automation, payments, and telecom/maps",
    accent: "emerald",
    skills: [
      "Docker",
      "AWS (EC2, S3, Lambda)",
      "Nginx",
      "GitHub Actions CI/CD",
      "Linux",
      "Playwright",
      "Paystack",
      "Flutterwave",
      "Google Maps",
      "SMTP / IMAP",
    ],
  },
];

export interface Testimonial {
  quote: string;
  /** Who said it. Leave empty and it shows as "Client feedback". */
  name?: string;
  /** Their role and company, e.g. "Product lead, Hikey". */
  role?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Wow. You're such a design freak.",
  },
  {
    quote:
      "This system is really nice, and it's really fast. We're really impressed with what you've done.",
  },
];
