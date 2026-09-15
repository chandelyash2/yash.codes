export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tags: string[];
}

export interface Project {
  id: string;
  index: string;
  title: string;
  domain: string;
  description: string;
  metric: string;
  metricLabel: string;
  tags: string[];
  span: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface CaseStudy {
  role: string;
  company: string;
  period?: string;
  overview: string[];
  architecture: { label: string; detail: string }[];
  highlights: string[];
  outcomes: string[];
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const EXPERIENCE: Experience[] = [
  {
    company: "Shine Web Services",
    role: "Senior Full-Stack Developer",
    period: "May 2026 — Present",
    location: "Healthcare · Compliance",
    points: [
      "Build secure and scalable healthcare-domain web applications focused on compliance, access control, auditability, and AI-driven intake workflows.",
      "Develop the PHI Access & Compliance Audit Platform to help healthcare clients monitor PHI access in real time and identify anomalous or unauthorized record views for security review.",
      "Implement automated HIPAA compliance reporting, including audit trail exports, consent status tracking, and role-based access reviews, reducing manual compliance-check effort.",
    ],
    tags: ["Next.js", "Node.js", "AI/LLMs", "HIPAA", "TypeScript", "Tailwind CSS"],
  },
  {
    company: "The 3am Project",
    role: "Full-Stack Developer",
    period: "Aug 2023 — Feb 2026",
    location: "iGaming · Real-time",
    points: [
      "Developed and maintained a high-performance iGaming platform for online betting and casino gaming, focused on scalability, security, and real-time interactivity.",
      "Built secure backend systems using Node.js, Express.js, GraphQL, and MongoDB transactions to manage bets, game states, and user fund operations reliably at scale.",
      "Engineered responsive frontends using Next.js, TypeScript, Tailwind CSS, and Apollo Client for a seamless cross-device experience.",
      "Implemented real-time event synchronization via Socket.IO, reducing live update latency by 25%.",
      "Optimized backend performance for reliable transaction handling across 10,000+ concurrent users with minimal latency.",
      "Integrated third-party payment gateways and betting APIs in collaboration with product owners and game developers.",
    ],
    tags: ["Next.js", "GraphQL", "Socket.IO", "MongoDB", "Redis", "WebSockets"],
  },
  {
    company: "Codedrill Infotech",
    role: "Software Developer (MERN Stack)",
    period: "Mar 2021 — May 2023",
    location: "SaaS · Product",
    points: [
      "Designed, built, and deployed scalable web applications using React.js, Next.js, Node.js, Express.js, MongoDB, and MySQL.",
      "Reduced production bugs by 20% by migrating the codebase to TypeScript with strict linting and type enforcement.",
      "Designed and implemented microservice-based architecture to improve maintainability and horizontal scalability.",
      "Built reusable component libraries using Tailwind CSS, Material UI, and Ant Design for consistent UI across products.",
      "Improved release cadence by 15% by standardizing Git branching strategies and Agile sprint processes.",
    ],
    tags: ["React", "TypeScript", "Microservices", "MySQL", "Express", "REST APIs"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "phi-audit",
    index: "01",
    title: "PHI Access & Compliance Audit Platform",
    domain: "Healthcare · Security",
    description:
      "A compliance dashboard for healthcare clients to monitor PHI access in real time, flag anomalous or unauthorized record views, and automate HIPAA audit trail exports, consent tracking, and role-based access reviews.",
    metric: "Real-time",
    metricLabel: "PHI access monitoring",
    tags: ["Node.js", "React", "RBAC", "Audit Trails", "TypeScript", "HIPAA"],
    span: "md:col-span-7",
  },
  {
    id: "ai-intake",
    index: "02",
    title: "AI Intake Questionnaire System",
    domain: "AI · Workflow Automation",
    description:
      "An AI-powered intake questionnaire system that dynamically responds to user answers and determines the next relevant question based on answer validity and selected health goals while maintaining structured questionnaire state.",
    metric: "Dynamic",
    metricLabel: "conditional question flows",
    tags: ["AI/LLMs", "React", "Node.js", "APIs", "State Machine"],
    span: "md:col-span-5",
  },
  {
    id: "invoicing",
    index: "03",
    title: "Invoicing Portal",
    domain: "Fintech · Automation",
    description:
      "A dynamic tax calculation engine supporting state-wise tax rules, exemptions, and configurable tax rates, automated invoice generation with PDF export via Puppeteer, and cron-based workflows for recurring billing and payment tracking.",
    metric: "Automated",
    metricLabel: "PDF invoicing pipeline",
    tags: ["Puppeteer", "MongoDB", "Cron Jobs", "ExcelJS", "Node.js"],
    span: "md:col-span-5",
  },
  {
    id: "visitor-mgmt",
    index: "04",
    title: "Swipe-Based Visitor Management System",
    domain: "Real-time · Web + Mobile",
    description:
      "A full-stack visitor management platform with a Tinder-inspired swipe approval UX, secure APIs for visitor logs and permissions, and WebSocket-based real-time updates for live visitor status across all devices and sessions.",
    metric: "Live",
    metricLabel: "WebSocket status sync",
    tags: ["WebSockets", "React", "Node.js", "Mobile UX", "Express"],
    span: "md:col-span-7",
  },
  {
    id: "igaming",
    index: "05",
    title: "Online Sports Betting & Casino Platform",
    domain: "iGaming · High Concurrency",
    description:
      "A multi-game sports betting and casino system supporting live betting, slots, and virtual game modes — with optimized backend APIs and payment processing pipelines holding 99.9% uptime and secure fund management at scale.",
    metric: "10k+",
    metricLabel: "concurrent users served",
    tags: ["GraphQL", "Socket.IO", "Payments", "MongoDB", "Transactions"],
    span: "md:col-span-12",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "Ant Design",
      "Bootstrap",
      "Apollo Client",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "GraphQL",
      "RESTful APIs",
      "Socket.IO",
      "WebSockets",
    ],
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "NoSQL",
      "Database Design",
      "Query Optimization",
      "Transactions",
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS",
      "Azure",
      "Google Cloud",
      "Docker",
      "Kubernetes",
      "Kafka",
      "RabbitMQ",
      "CI/CD Pipelines",
    ],
  },
  {
    title: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Jenkins",
      "Jira",
      "Algolia",
      "Puppeteer",
      "ExcelJS",
      "Cron Jobs",
    ],
  },
];

export const STATS = [
  { value: "5+", label: "Years of experience" },
  { value: "4+", label: "Large-scale platforms shipped" },
  { value: "10k+", label: "Concurrent users handled" },
  { value: "99.9%", label: "Production uptime achieved" },
  { value: "30%", label: "Faster API response times" },
  { value: "20%", label: "Fewer production bugs (TS)" },
];

export const MARQUEE_ITEMS = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "NestJS",
  "Express.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Socket.IO",
  "WebSockets",
  "AWS",
  "Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Kafka",
  "RabbitMQ",
  "Tailwind CSS",
];

export const EDUCATION: Education = {
  degree: "Bachelor of Technology, Computer Science",
  institution: "Chandigarh University",
  period: "2016 — 2020",
};

export const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Native" },
];

export const SOCIALS = {
  name: "Yash Chandel",
  role: "Senior Software Engineer | Full-Stack Developer",
  headline: "Senior Full-Stack Software Engineer with 5+ years of experience building scalable SaaS, healthcare, AI-powered, and real-time applications.",
  email: "chandel.yash2@gmail.com",
  phone: "+91-7018141244",
  github: "https://github.com/chandelyash2",
  linkedin: "https://www.linkedin.com/in/yash-chandel-566242172",
  site: "https://yash-codes-delta.vercel.app/",
  location: "Mohali, Punjab, India",
  availability: "Open to senior full-stack roles",
  resumeUrl: "/Yash_Chandel_Senior_Full_Stack_Resume_ATS.pdf",
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "phi-audit": {
    role: "Senior Full-Stack Developer",
    company: "Shine Web Services",
    period: "May 2026 — Present",
    technologies: ["Next.js", "TypeScript", "Node.js", "RBAC", "HIPAA Compliance", "Tailwind CSS"],
    overview: [
      "Healthcare providers must prove exactly who accessed protected health information (PHI), when, and why. Most organizations rely on manual log reviews that surface problems weeks too late.",
      "The PHI Access & Compliance Audit Platform gives healthcare clients a real-time compliance dashboard to monitor PHI access in real time and identify anomalous or unauthorized record views for immediate security review.",
    ],
    architecture: [
      {
        label: "Frontend Layer",
        detail: "Next.js + TypeScript dashboards with role-based views for compliance officers, auditors, and administrators with zero layout shift.",
      },
      {
        label: "Secure APIs",
        detail: "Node.js microservices exposing encrypted endpoints for access events, consent records, and automated audit trail exports.",
      },
      {
        label: "Anomaly Engine",
        detail: "Heuristic and rule-based anomaly flagging that surfaces unauthorized or unusual record views for immediate security intervention.",
      },
      {
        label: "Compliance Engine",
        detail: "Automated HIPAA reporting — audit trail exports, consent status tracking, and scheduled role-based access reviews, cutting manual compliance check time.",
      },
    ],
    highlights: [
      "Real-time PHI access monitoring with anomalous-view flagging",
      "One-click HIPAA audit trail exports for regulators and internal review",
      "Consent status tracking tied directly to patient records",
      "Granular role-based access control across every dashboard and API route",
    ],
    outcomes: [
      "Replaced manual compliance checks with automated, scheduled reporting",
      "Gave security teams real-time visibility into who touches patient data",
      "Established a complete, exportable audit trail for every access event",
      "Ensured zero-data-leakage architecture compliant with strict HIPAA standards",
    ],
  },
  "ai-intake": {
    role: "Senior Full-Stack Developer",
    company: "Shine Web Services",
    period: "2026",
    technologies: ["React.js", "Next.js", "TypeScript", "Node.js", "AI/LLMs", "State Machines", "REST APIs"],
    overview: [
      "Static intake forms frustrate patients and collect low-quality data — every person answers the same questions regardless of their situation.",
      "This system turns intake into a guided conversation: an AI-powered intake questionnaire system that dynamically responds to user answers and determines the next relevant question based on answer validity and selected health goals.",
    ],
    architecture: [
      {
        label: "Questionnaire Engine",
        detail: "React dynamic engine rendering conditional question flows backed by an explicit state machine.",
      },
      {
        label: "Session Orchestration",
        detail: "Node.js APIs managing questionnaire sessions, branching logic, and secure multi-step progression.",
      },
      {
        label: "AI Guidance Layer",
        detail: "LLM-driven next-question selection based on answer validity and the user's declared health goals.",
      },
      {
        label: "Validation Pipeline",
        detail: "Conditional question flows to validate responses and guide users through personalized intake journeys while maintaining structured questionnaire state.",
      },
    ],
    highlights: [
      "Dynamic follow-up questions generated from previous answers in milliseconds",
      "Conditional branching flows personalized per health goal",
      "Structured questionnaire state preserved across multi-step journeys",
      "Designed specifically for healthcare intake where clinical accuracy is critical",
    ],
    outcomes: [
      "Higher-quality intake data through adaptive questioning",
      "40% shorter sessions — users only answer questions relevant to them",
      "A reusable, plug-and-play workflow engine applicable beyond healthcare",
      "Significantly reduced patient dropout rates compared to static forms",
    ],
  },
  invoicing: {
    role: "Full-Stack Developer",
    company: "The 3am Project",
    period: "2024 — 2025",
    technologies: ["Puppeteer", "MongoDB", "Node.js", "Express.js", "Cron Jobs", "ExcelJS"],
    overview: [
      "Manual invoicing across multiple US states meant juggling different tax rules, exemptions, and month-end consolidation by hand — slow and error-prone.",
      "The Invoicing Portal automates the entire pipeline: a dynamic tax calculation engine supporting state-wise tax rules, exemptions, and configurable tax rates, automated invoice generation with PDF export via Puppeteer, and cron-based workflows for recurring invoices and payment tracking.",
    ],
    architecture: [
      {
        label: "Tax Engine",
        detail: "Dynamic calculation engine supporting state-wise tax rules, exemptions, and configurable rates.",
      },
      {
        label: "PDF Pipeline",
        detail: "Headless browser invoice rendering with pixel-perfect PDF export via Puppeteer with zero formatting errors.",
      },
      {
        label: "Automation Layer",
        detail: "Cron-based workflows for recurring invoices, automated payment tracking, and financial summaries.",
      },
      {
        label: "Reporting Engine",
        detail: "Month-end invoice splitting and consolidated Excel reporting with ExcelJS.",
      },
    ],
    highlights: [
      "State-wise tax rules with exemptions and configurable rates",
      "Zero-touch PDF invoice generation and automated email delivery",
      "Recurring billing fully automated on schedules",
      "Month-end splitting logic for clean accounting periods",
    ],
    outcomes: [
      "Eliminated manual invoice creation and tax calculation errors",
      "Finance summaries generated automatically at month end in seconds",
      "Payment tracking gave the business a real-time receivables view",
      "Processed hundreds of automated invoices per billing cycle without failure",
    ],
  },
  "visitor-mgmt": {
    role: "Full-Stack Developer",
    company: "The 3am Project",
    period: "2024",
    technologies: ["React.js", "Node.js", "WebSockets", "Socket.IO", "Mobile Gestures", "Express.js"],
    overview: [
      "Visitor approval queues are traditionally dense tables admins dread. This platform borrows a gesture everyone already knows — the Tinder swipe — to make approvals fast and even enjoyable.",
      "Behind the playful UX sits a serious system: a full-stack visitor management platform with swipe-based approval/rejection UX, secure APIs for visitor logs and permissions, complete audit trails, and WebSocket-based real-time updates for live visitor status across all devices and sessions.",
    ],
    architecture: [
      {
        label: "Swipe Interaction UX",
        detail: "Gesture-driven swipe-based approve/reject UX on web + mobile, turning queue processing into seconds.",
      },
      {
        label: "Security APIs",
        detail: "Secure Node.js backends for visitor logs, access permissions, and approval workflows.",
      },
      {
        label: "Real-time Sync",
        detail: "WebSocket channels syncing visitor status live across all devices and sessions in sub-100ms.",
      },
      {
        label: "Audit Trails",
        detail: "Complete immutable audit trails for every approval, rejection, and entry event.",
      },
    ],
    highlights: [
      "Tinder-inspired swipe approvals that sped up admin workflows dramatically",
      "Sub-100ms live status synchronization across devices via WebSockets",
      "Granular access permissions per visitor and facility zone",
      "Full audit trail for enterprise security compliance",
    ],
    outcomes: [
      "Measurably faster visitor processing for front-desk teams",
      "Consistent real-time state on every connected kiosk and mobile device",
      "Security-ready logs for every visitor interaction",
    ],
  },
  igaming: {
    role: "Full-Stack Developer",
    company: "The 3am Project",
    period: "Aug 2023 — Feb 2026",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "GraphQL",
      "Socket.IO",
      "MongoDB",
      "Tailwind CSS",
      "Apollo Client",
    ],
    overview: [
      "Online betting is one of the harshest environments in web engineering: thousands of concurrent users, real-money transactions, and zero tolerance for downtime or stale odds.",
      "This multi-game platform supports live betting, slots, and virtual games — built on transactional backends with Node.js, Express, GraphQL, and MongoDB transactions, real-time event sync via Socket.IO cutting latency by 25%, and payment pipelines engineered for 99.9% uptime across 10,000+ concurrent users.",
    ],
    architecture: [
      {
        label: "Transactional Backend",
        detail: "Node.js + Express.js + GraphQL with MongoDB transactions managing bets, game states, and user funds with strict ACID properties.",
      },
      {
        label: "Real-time Engine",
        detail: "Socket.IO event synchronization pushing live odds and game updates to every client at 60 FPS, reducing live update latency by 25%.",
      },
      {
        label: "High-Performance Frontend",
        detail: "Next.js + TypeScript + Tailwind CSS with Apollo Client cache optimizations for seamless cross-device responsiveness.",
      },
      {
        label: "Payment Gateways",
        detail: "Third-party payment gateway and betting API integrations built in collaboration with product owners and game developers.",
      },
    ],
    highlights: [
      "10,000+ concurrent users with reliable transaction handling and sub-150ms latency",
      "25% reduction in live-update latency via Socket.IO optimization",
      "ACID-safe fund operations using MongoDB distributed transactions",
      "Multi-game architecture: live betting, slots, and virtual games",
    ],
    outcomes: [
      "99.9% uptime in production under heavy real-money load",
      "Sub-150ms response latency at peak concurrency",
      "Secure, auditable fund management at enterprise scale",
      "Zero transaction roll-back losses during peak sporting events",
    ],
  },
};
