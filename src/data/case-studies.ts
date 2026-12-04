/**
 * In-depth case studies for the flagship projects.
 *
 * Every statement here is drawn from David's CV, `projects.ts`, or what the live
 * product shows publicly. No invented metrics, timelines, or team sizes; when you
 * learn a new verified detail, add it here.
 */

export interface CaseStudyStep {
  label: string;
  detail: string;
}

export interface ArchitectureLayer {
  label: string;
  nodes: string[];
}

export interface FlowNode {
  label: string;
  note?: string;
  /** start: where the flow begins · go: a good outcome · stop: a failure outcome */
  tone?: "start" | "go" | "stop";
}

export interface FlowLane {
  label: string;
  /** Nodes in order, joined by arrows. */
  nodes: FlowNode[];
  /** An alternative path that leaves this lane, drawn underneath it. */
  branch?: { label: string; nodes: FlowNode[] };
}

/** A state-flow diagram plus short written parts explaining it. */
export interface HowItWorks {
  title: string;
  intro: string;
  flow: FlowLane[];
  parts: { title: string; body: string }[];
}

export interface CaseStudy {
  slug: string;
  /** One sentence shown under the title. */
  tagline: string;
  role: string;
  platforms: string[];
  sector: string;
  /** Paragraphs: the problem and who it's for. */
  brief: string[];
  /** The pieces David built, each a short title + explanation. */
  scope: { title: string; body: string }[];
  /** The core journey through the product, in order. */
  journey?: { title: string; intro: string; steps: CaseStudyStep[] };
  /** A diagram and short notes on how the core system behaves. */
  howItWorks?: HowItWorks;
  /** System layout, left (clients) to right (data & integrations). */
  architecture: ArchitectureLayer[];
  /** Engineering decisions worth explaining. */
  decisions?: { title: string; body: string }[];
  /** Extra screens beyond the scroll recording. */
  gallery: { src: string; alt: string; kind: "desktop" | "mobile" }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "testis",
    tagline:
      "My startup: an AI QA agent that reads what your app should do, uses it like a person, and proves every bug it reports.",
    role: "Founder & lead engineer",
    platforms: ["npm CLI", "GitHub Action", "Web dashboard", "VS Code & MCP"],
    sector: "Developer tools · My startup",
    brief: [
      "Testing is the part of shipping that teams skip first. Scripted end-to-end tests are slow to write and break every time the UI changes, and manual QA doesn't keep up with how fast teams ship now. AI testers promised to help, but they tend to report bugs that aren't real, and once you can't trust a report you stop reading them.",
      "Testis Dev takes a different approach. You give it what your app should do, usually a product requirements document, and it tests the app the way a person would: it signs in, clicks, types, calls your API and runs your CLI. Every bug it reports comes with proof: the steps, the exact text that was on screen, and a screenshot. There are no test scripts to write or maintain.",
    ],
    scope: [
      {
        title: "The tester",
        body: "An autonomous agent that works in phases (look, plan, test, record, report), giving each area of the app a fresh browser, API client or terminal, and writing its own to-do list from the PRD.",
      },
      {
        title: "Web, API & CLI testing",
        body: "Web apps in a real Chromium browser through Playwright. APIs from your OpenAPI file, chaining the ids they return and signing in as each role. CLIs in a sandbox, including full-screen menus in a real terminal.",
      },
      {
        title: "CLI, CI & integrations",
        body: "A published npm CLI (@testisdev/cli), a GitHub Action that tests what a pull request changed and fails the check on a bug, one-command issue filing to GitHub, Jira or Linear, and Slack updates.",
      },
      {
        title: "Platform & editor tools",
        body: "The website, dashboard and plans, with optional cloud sync for reports and evidence. A VS Code panel and an MCP server so Claude Code and Cursor can run tests too.",
      },
    ],
    journey: {
      title: "From PRD to proven bugs",
      intro: "About five minutes from install to the first report.",
      steps: [
        { label: "Point it at your app", detail: "`testis configure` sets the start command, logins and PRD. No PRD yet? It writes you a prompt to make one." },
        { label: "It plans", detail: "It splits the PRD and the app into areas and behaviours. Numbered requirements are each checked against the list." },
        { label: "It tests like a person", detail: "A fresh browser, API client or terminal per area: it signs in, clicks, types and uploads files it makes." },
        { label: "You get bugs with proof", detail: "A report opens with bugs first, then what works, then what couldn't be checked, and why." },
        { label: "File it", detail: "`testis issue 1 --to github` files a bug in one command, with a fix prompt for your coding assistant." },
      ],
    },
    architecture: [
      { label: "Inputs", nodes: ["PRD", "OpenAPI file", "Start command & logins", "Secrets (never shown to the model)"] },
      { label: "Tester", nodes: ["Look → Plan → Test", "Record → Report", "Proof & second-look rules"] },
      { label: "Drivers", nodes: ["Playwright + Chromium", "API client, per role", "Sandboxed real terminal"] },
      { label: "Outputs", nodes: ["report.html / report.md", "GitHub · Jira · Linear", "PR check & Slack"] },
    ],
    decisions: [
      {
        title: "Rules in code, not in a prompt",
        body: "Trust is the product, so the safeguards can't rely on a model following instructions. A bug must quote text that was really on screen (or an error the app reported); a quote that was never shown gets sent back. The tester can't claim a result before it has looked at what its action did.",
      },
      {
        title: "Every bug gets a second look",
        body: "Before a bug is recorded, the tester checks it isn't its own mistake and tries once more. Reports mark bugs as checked twice, so a developer can act on them without re-testing first.",
      },
      {
        title: "Honest about gaps",
        body: "\"Could not check\" has to say why, and is only accepted once it's confirmed the check needs something outside the app. Wording differences like \"Login\" vs \"Sign in\" aren't bugs, and something missing is only a bug if the PRD asked for it. Other ideas are listed as suggestions.",
      },
      {
        title: "Your machine, your model",
        body: "The tester runs locally or in your CI; your code is never uploaded. It works with any AI model on your own key, from OpenAI, Anthropic and Gemini to local Ollama or LM Studio, so you pay your provider directly. Secrets are typed for the tester but never shown to the model.",
      },
      {
        title: "Safe by default",
        body: "It never pays real money or deletes data it didn't create, and it refuses to run against a remote database or live payment keys. It creates its own test data through the app itself.",
      },
      {
        title: "Built into the workflow",
        body: "In CI it tests only what a pull request changed, keeps a single comment up to date and fails the check on a bug, so it works as a merge gate rather than another dashboard to remember.",
      },
    ],
    gallery: [
      { src: "/previews/testis/mobile.webp", alt: "testis.dev on mobile", kind: "mobile" },
      { src: "/previews/testis/frame-a.webp", alt: "A live run: plan, then testing the checkout like a person", kind: "desktop" },
      { src: "/previews/testis/frame-b.webp", alt: "Web apps, APIs and CLIs, with mobile coming next", kind: "desktop" },
    ],
  },
  {
    slug: "liftby4west",
    tagline:
      "Door-to-door luggage logistics: your bags are collected at home, checked in for you, and delivered wherever you're staying.",
    role: "Lead engineer, end to end",
    platforms: ["iOS app", "Android app", "Web platform", "Admin & staff portals"],
    sector: "Logistics",
    brief: [
      "Travelling with luggage means dragging bags to the airport, queueing to check in, waiting at the carousel and hauling everything to the hotel. LiftBy4West removes all of that: a driver collects the bags at the customer's door, checks them in, and delivers them to wherever they're staying on the other side.",
      "It only works if customers trust a stranger with their belongings. So every bag has to be traceable at every moment, and it can only ever change hands with the right person.",
    ],
    scope: [
      {
        title: "Passenger & driver apps",
        body: "Two React Native (Expo) apps, published on the App Store and Google Play. Passengers book pickups, follow every handoff and message their driver; drivers work through their jobs stop by stop.",
      },
      {
        title: "Web platform",
        body: "The public site and booking flow, sharing the same backend and booking model as the apps.",
      },
      {
        title: "Admin & staff portals",
        body: "Internal tools for operations: managing bookings and drivers, and a ticketing and support system for customer issues.",
      },
      {
        title: "Backend & infrastructure",
        body: "Node.js APIs on PostgreSQL, Redis and BullMQ workers, deployed on AWS EC2 with Docker, Nginx and GitHub Actions CI/CD.",
      },
    ],
    journey: {
      title: "Five recorded stops",
      intro:
        "Every bag moves through the same stops. Each one is recorded and shown to the customer, so they always know where their luggage is.",
      steps: [
        { label: "Picked up", detail: "A driver arrives at the customer's door, every bag is photographed and sealed with tamper-evident tags." },
        { label: "Checked in", detail: "The bags are checked in at the airport for the customer's flight." },
        { label: "Landed", detail: "The flight lands and the bags are collected on arrival." },
        { label: "Out for delivery", detail: "A driver heads to the hotel, office or home, tracked live on the map." },
        { label: "Delivered", detail: "The handoff completes only once the recipient's 4-digit code matches." },
      ],
    },
    architecture: [
      { label: "Clients", nodes: ["Passenger app (Expo)", "Driver app (Expo)", "Web platform", "Admin & staff portals"] },
      { label: "API", nodes: ["Node.js REST API", "WebSocket location stream", "Auth & roles"] },
      { label: "Async", nodes: ["BullMQ workers", "Notifications", "Redis cache"] },
      { label: "Data & services", nodes: ["PostgreSQL", "Google Maps", "Paystack", "AWS EC2 · Docker · Nginx"] },
    ],
    decisions: [
      {
        title: "A code for every handoff",
        body: "Luggage only moves between people when a 4-digit code is verified, so bags can only go to the right driver and the right recipient. The check happens on the server, and every verified handoff advances the bag to its next recorded stop.",
      },
      {
        title: "Live location without polling",
        body: "Driver positions are pushed over WebSockets and drawn on Google Maps, so passengers see the driver move in real time instead of waiting on a refresh.",
      },
      {
        title: "Heavy work off the request path",
        body: "Adding Redis caching and moving heavy jobs, such as notifications and status fan-out, to BullMQ workers cut API latency by 80%. Requests return quickly and the slow work happens in the background.",
      },
      {
        title: "One backend, five clients",
        body: "Both apps, the web platform and both portals read and write the same booking model, so a handoff recorded by a driver shows up for the passenger, the web and operations at once.",
      },
    ],
    gallery: [
      { src: "/mobile/liftby4west/screen-4.png", alt: "Passenger home with a bag in transit", kind: "mobile" },
      { src: "/mobile/liftby4west/screen-6.png", alt: "Live driver map", kind: "mobile" },
      { src: "/mobile/liftby4west/screen-5.png", alt: "Trip history", kind: "mobile" },
      { src: "/mobile/liftby4west/screen-7.png", alt: "Track a bag by its code", kind: "mobile" },
      { src: "/mobile/liftby4west/screen-2.png", alt: "Sign in with email, Apple or Google", kind: "mobile" },
      { src: "/mobile/liftby4west/screen-1.png", alt: "App launch screen", kind: "mobile" },
      { src: "/previews/liftby4west/frame-b.webp", alt: "Live map, lock-screen updates and an alert at every stage", kind: "desktop" },
      { src: "/previews/liftby4west/frame-a.webp", alt: "Booking from the web, from ₦11,000 a bag", kind: "desktop" },
    ],
  },
  {
    slug: "mentis",
    tagline:
      "Mental health support for Nigeria: self-paced courses, private check-ins and licensed professionals in one calm place.",
    role: "Full-stack engineer",
    platforms: ["Web platform"],
    sector: "Health",
    brief: [
      "Getting mental health support in Nigeria often means not knowing where to start, who is qualified, or whether what you share will stay private. Mentis brings learning, self-tracking and licensed professional support together, so there's a next step wherever someone is starting from.",
      "The product is sensitive by nature, so privacy had to be designed in rather than added later.",
    ],
    scope: [
      {
        title: "Self-paced courses",
        body: "Courses on anxiety, stress, sleep and more, written for everyday life in Nigeria and free to start.",
      },
      {
        title: "Provider discovery",
        body: "Search for licensed counsellors, therapists and psychologists, and arrange private sessions online or in person.",
      },
      {
        title: "Private wellbeing check-ins",
        body: "Short, gentle check-ins kept private to the user, which help them notice patterns over time.",
      },
      {
        title: "Workplace & bespoke programmes",
        body: "Training and tailored programmes for organisations that want to support their teams.",
      },
    ],
    journey: {
      title: "Three ways in",
      intro: "The product meets people where they are, with three entry points that work on their own or together.",
      steps: [
        { label: "Learn", detail: "Start a self-paced course with no commitment and no cost." },
        { label: "Track", detail: "Take a free wellbeing check-in and watch patterns build over time, privately." },
        { label: "Talk", detail: "Find a verified, licensed professional and book a private session." },
      ],
    },
    architecture: [
      { label: "Clients", nodes: ["Next.js web app", "Provider directory", "Course player"] },
      { label: "API", nodes: ["Node.js API", "Auth & consent"] },
      { label: "Data", nodes: ["PostgreSQL", "Private check-in records", "Provider verification"] },
    ],
    decisions: [
      {
        title: "Private by design",
        body: "Check-in data belongs to the user and stays private to them. Anything used to build a wider picture of mental health across Nigeria is used only with consent. The platform is built to be NDPR-conscious from the start.",
      },
      {
        title: "Verified before listed",
        body: "Providers are verified before they appear in the directory, so anyone booking a session is talking to a licensed professional.",
      },
      {
        title: "A low first step",
        body: "Courses and check-ins are free to start and don't require a session booking, which lowers the barrier for someone who isn't ready to talk to anyone yet.",
      },
    ],
    gallery: [
      { src: "/previews/mentis/mobile.webp", alt: "Mentis on mobile", kind: "mobile" },
      { src: "/previews/mentis/frame-a.webp", alt: "Self-paced courses and finding a professional", kind: "desktop" },
      { src: "/previews/mentis/frame-b.webp", alt: "Private wellbeing check-ins", kind: "desktop" },
    ],
  },
  {
    slug: "heritage-property",
    tagline:
      "A property marketplace for Nigeria where every listing, agent and payment is verified, from first search to keys in hand.",
    role: "Full-stack engineer",
    platforms: ["Web platform", "Agent portal", "Admin tools"],
    sector: "Real estate",
    brief: [
      "Property fraud is common in Nigerian real estate: fake listings, unverifiable agents, and cash paid into the wrong hands. Heritage Property & Investment is a marketplace for rentals and sales that is designed so that can't happen.",
      "The aim was to move every risky step, from inspection and contract to payment, onto the platform where it can be checked and recorded.",
    ],
    scope: [
      {
        title: "Search & listings",
        body: "Multi-criteria search by location, property type and bedrooms, with sorting, grid and list views, saved favourites, and clear For rent, For sale, Reserved and Rented states.",
      },
      {
        title: "Agent profiles & portal",
        body: "Identity-checked agents list and manage their properties, with a visible verified badge on everything they post.",
      },
      {
        title: "Enquiries & inspections",
        body: "Seekers enquire and book inspections with a verified agent at a time that suits them.",
      },
      {
        title: "Contracts & payments",
        body: "Pre-filled contracts are signed on the platform, and payment runs through Paystack in Naira with an instant receipt.",
      },
    ],
    journey: {
      title: "From browse to keys",
      intro: "Every step of a rental or purchase happens on the platform, where it can be verified and recorded.",
      steps: [
        { label: "Discover", detail: "Browse verified listings and filter by location, price and type, with no account needed." },
        { label: "Book inspection", detail: "Book a viewing with a KYC-verified agent." },
        { label: "Sign securely", detail: "Download a pre-filled contract, sign it and upload it back. Both parties sign on the platform." },
        { label: "Pay securely", detail: "Pay in Naira through Paystack, directly to Heritage, with an instant receipt and no cash handovers." },
      ],
    },
    architecture: [
      { label: "Clients", nodes: ["Next.js marketplace", "Agent portal", "Admin review"] },
      { label: "API", nodes: ["Node.js API", "Search & filters", "Enquiry workflow"] },
      { label: "Data & services", nodes: ["PostgreSQL", "Document storage", "Paystack"] },
    ],
    decisions: [
      {
        title: "Trust as a feature",
        body: "Verification is visible: agents carry a verified badge only after an identity check, and admins review title documents (Certificate of Occupancy, Deed or Survey Plan) before a listing goes live.",
      },
      {
        title: "No money off-platform",
        body: "Payments go through Paystack directly to the company with an instant receipt, closing the gap where most property fraud happens.",
      },
      {
        title: "Browse without friction",
        body: "Search and listings work without an account, so people can explore freely. Sign-in is only needed once they act.",
      },
    ],
    gallery: [
      { src: "/previews/heritage-property/mobile.webp", alt: "Heritage on mobile", kind: "mobile" },
      { src: "/previews/heritage-property/frame-b.webp", alt: "Four steps from discovery to payment", kind: "desktop" },
      { src: "/previews/heritage-property/frame-a.webp", alt: "Search, filters and verified listings", kind: "desktop" },
    ],
  },
  {
    slug: "nsib",
    tagline:
      "The official website of Nigeria's Safety Investigation Bureau, covering aviation, maritime and rail safety in one public platform.",
    role: "Engineer, web platform",
    platforms: ["Public website", "Operations hub", "Publications archive"],
    sector: "Government",
    brief: [
      "The Nigerian Safety Investigation Bureau is the independent federal agency that investigates transport accidents and serious incidents across aviation, maritime and rail. Its job is fact-finding, not fault-finding: working out what happened so it doesn't happen again.",
      "The website has to serve very different audiences at once: the public reporting an accident, industry reading investigation reports, staff, and anyone following the Bureau's work.",
    ],
    scope: [
      {
        title: "Multi-sector structure",
        body: "One site covering three transport sectors, with the Bureau's units, directorates, organisation and management team.",
      },
      {
        title: "Operations centre",
        body: "A digital operations hub with a live sector overview and links to flight and vessel tracking tools.",
      },
      {
        title: "Reporting & publications",
        body: "A prominent accident-reporting path, plus a public archive of reports, publications, news and events.",
      },
      {
        title: "Learning portal & staff access",
        body: "Entry points for the Bureau's learning portal and staff email, built into the same navigation.",
      },
    ],
    journey: {
      title: "Built for four audiences",
      intro: "The information architecture gives each audience a direct path from the first screen.",
      steps: [
        { label: "Report", detail: "Anyone can find the accident-reporting path from every page." },
        { label: "Follow", detail: "The public and the press follow news, events and the operations centre." },
        { label: "Research", detail: "Industry and researchers browse reports and publications by sector." },
        { label: "Work", detail: "Staff reach the learning portal and email from the main navigation." },
      ],
    },
    architecture: [
      { label: "Clients", nodes: ["Public website", "Operations centre", "Learning portal link"] },
      { label: "Content", nodes: ["Sectors & units", "Reports & publications", "News & events"] },
      { label: "Services", nodes: ["Accident reporting", "Flight & vessel trackers", "Staff email"] },
    ],
    decisions: [
      {
        title: "Serious, but readable",
        body: "The Bureau's work is serious, so the design stays calm and authoritative: a dark operational hero, a clear red for urgent actions like reporting, and plain language throughout.",
      },
      {
        title: "Urgent actions always visible",
        body: "Reporting an accident is the most important thing a visitor can do, so it sits in the header on every page instead of being buried in a menu.",
      },
      {
        title: "One structure, three sectors",
        body: "Aviation, maritime and rail share the same structure for units, reports and updates, so the site stays consistent as content grows.",
      },
    ],
    gallery: [
      { src: "/previews/nsib/mobile.webp", alt: "NSIB on mobile", kind: "mobile" },
      { src: "/previews/nsib/frame-a.webp", alt: "Operations centre, flight and vessel trackers, publications", kind: "desktop" },
      { src: "/previews/nsib/frame-b.webp", alt: "Fact-finding, not fault-finding", kind: "desktop" },
    ],
  },
  {
    slug: "naape",
    tagline:
      "The web platform and mobile app for the association of Nigeria's aircraft pilots and engineers, serving 3,000+ members.",
    role: "Full-stack & mobile engineer",
    platforms: ["Web platform", "Android app", "Member portal"],
    sector: "Professional association",
    brief: [
      "The National Association of Aircraft Pilots and Engineers represents licensed pilots and aircraft engineers across Nigeria. Its members needed one place to manage their membership, pay dues, and keep up with the association's news, publications and events.",
      "Members are often on the move, so the platform had to work on the web and as an app.",
    ],
    scope: [
      {
        title: "Member accounts",
        body: "Joining, authentication and a member portal for managing membership.",
      },
      {
        title: "Dues",
        body: "Members pay and track their dues online instead of through manual collection.",
      },
      {
        title: "Publications, news & events",
        body: "Official publications, announcements, an events calendar and a gallery, published once and shown on both web and mobile.",
      },
      {
        title: "Mobile app",
        body: "A React Native app on Google Play, synced with naape.ng through the same backend.",
      },
    ],
    journey: {
      title: "A member's year",
      intro: "The platform covers everything a member does with the association.",
      steps: [
        { label: "Join", detail: "Apply for membership and create an account." },
        { label: "Pay dues", detail: "Pay and track dues from the web or the app." },
        { label: "Stay informed", detail: "Read publications and announcements as they're released." },
        { label: "Attend", detail: "Find upcoming events and their details in one feed." },
      ],
    },
    architecture: [
      { label: "Clients", nodes: ["Next.js website", "Member portal", "React Native app"] },
      { label: "API", nodes: ["Node.js API", "Auth & membership"] },
      { label: "Data", nodes: ["PostgreSQL", "Dues records", "Content & events"] },
    ],
    decisions: [
      {
        title: "One backend for web and mobile",
        body: "The website and the app share one API and database, so a publication or event is created once and appears everywhere, and a member's dues status is the same wherever they check it.",
      },
      {
        title: "Built for scale",
        body: "The platform serves 3,000+ licensed aviation professionals, so membership records and dues are modelled carefully from the start.",
      },
    ],
    gallery: [
      { src: "/mobile/naape/screen-2.png", alt: "NAAPE app home and events", kind: "mobile" },
      { src: "/mobile/naape/screen-3.png", alt: "NAAPE app publications", kind: "mobile" },
      { src: "/previews/naape/mobile.webp", alt: "naape.ng on mobile", kind: "mobile" },
      { src: "/previews/naape/frame-b.webp", alt: "Why join: advocacy, training, safety standards, networking", kind: "desktop" },
      { src: "/previews/naape/frame-a.webp", alt: "About the association", kind: "desktop" },
    ],
  },
  {
    slug: "laumga-mandate",
    tagline:
      "Monthly pledges for an alumni foundation: a supporter approves a mandate once, and each month's pledge is collected from their bank account automatically.",
    // TODO(confirm): Role wording.
    role: "Engineer, payment mandate system",
    platforms: ["Membership page", "Mandate & payment jobs", "Reconciliation reports"],
    sector: "Non-profit",
    brief: [
      "LAUMGA is an alumni foundation. Its Mandate program funds welfare, scholarships and campus support through monthly pledges at three tiers: Supporter, Builder and Guardian.",
      "The foundation needed to collect those pledges every month without asking supporters to pay by hand each time. With a mandate, a supporter approves once and the payment is then taken from their bank account each month.",
    ],
    scope: [
      {
        title: "Bank-linked mandates",
        body: "Recurring payment authorisations connected to the bank, so an approved pledge can be collected every month.",
      },
      {
        title: "Daily payment job",
        body: "A scheduled job runs every day, finds approved mandates that are due, and queues one payment job for each.",
      },
      {
        title: "Retries for failed debits",
        body: "A failed debit is tried again a few times, with a longer wait each time. If it still fails, it's marked failed and flagged for follow-up.",
      },
      {
        title: "Reconciliation reports",
        body: "After each billing cycle, a report compares the bank's records with ours.",
      },
    ],
    // TODO(confirm): Add any other mandate states the system uses (for example
    // cancelled or paused) and the exact retry count. Only the states and
    // behaviour confirmed so far are shown.
    howItWorks: {
      title: "How a pledge gets paid",
      intro:
        "A mandate has to be approved before it can be charged. After that, every month follows the same path.",
      flow: [
        {
          label: "The mandate",
          nodes: [
            { label: "Pending approval", note: "Waiting for the supporter to approve it", tone: "start" },
            { label: "Active", note: "Approved once, collected every month", tone: "go" },
          ],
        },
        {
          label: "Every month, active mandates only",
          nodes: [
            { label: "Due", note: "Found by the daily job" },
            { label: "Payment job queued", note: "One per mandate" },
            { label: "Reference checked", note: "Mandate + billing month" },
            { label: "Paid", tone: "go" },
          ],
          branch: {
            label: "If the debit fails",
            nodes: [
              { label: "Retried", note: "A few times, waiting longer each time" },
              { label: "Marked failed", note: "Flagged for follow-up", tone: "stop" },
            ],
          },
        },
        {
          label: "After each cycle",
          nodes: [{ label: "Reconciliation report", note: "The bank's records against ours" }],
        },
      ],
      parts: [
        {
          title: "How a mandate moves",
          body: "A new mandate starts as pending approval. Once the supporter approves it, it becomes active, and a payment only ever runs on an active mandate. Each day a scheduled job finds the active mandates that are due and queues one payment job for each of them.",
        },
        {
          title: "No double charges",
          body: "Every payment attempt carries a unique reference built from the mandate and the billing month. The job checks that reference before it charges, so a job that runs twice still can't take the same month's pledge twice.",
        },
        {
          title: "Reconciliation",
          body: "After each cycle, a reconciliation report compares what the bank recorded with what our system recorded. Any payment where the two disagree shows up in the report, so it can be looked into.",
        },
      ],
    },
    // TODO(confirm): Name the real technology in each layer (backend language,
    // database, queue, bank or payment provider) once confirmed.
    architecture: [
      { label: "Supporters", nodes: ["Membership page", "Pledge tiers", "Mandate approval"] },
      { label: "Scheduling", nodes: ["Daily scheduled job", "Due, active mandates"] },
      { label: "Payments", nodes: ["Payment job queue", "Reference check", "Retries with growing delays"] },
      { label: "Bank & records", nodes: ["Bank integration", "Reconciliation reports"] },
    ],
    gallery: [
      { src: "/previews/laumga-mandate/mobile.webp", alt: "The membership page on mobile", kind: "mobile" },
      { src: "/previews/laumga-mandate/frame-a.webp", alt: "The three monthly pledge tiers", kind: "desktop" },
      { src: "/previews/laumga-mandate/frame-b.webp", alt: "How the foundation puts monthly mandates to work", kind: "desktop" },
    ],
  },
];

export const CASE_STUDY_ORDER = CASE_STUDIES.map((c) => c.slug);

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
