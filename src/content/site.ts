/**
 * Single source of truth for all site content.
 *
 * NOTE: Internal program/product codenames are deliberately genericized here.
 * Describe capability, architecture and scale — never the internal project name.
 */

export const site = {
  name: "Mahesh Babu Samudrala",
  shortName: "Mahesh Babu Samudrala",
  initials: "MS",
  role: "AI & ML Engineering Leader | Forward Deployed Engineer",
  tagline:
    "I lead AI engineering teams and build the systems myself — taking agentic AI platforms from whiteboard to production inside one of the largest healthcare enterprises in the world.",
  location: "Minnesota, USA",
  url: "https://maheshsamudrala.com",
  email: "samudrala.maheshbabu@gmail.com",
  resumePath: "/MaheshBabu_Samudrala_Resume.pdf",
  // Colour-graded portrait: backdrop neutralised to the site palette so the
  // photo reads as intentional rather than pasted on.
  photo: "/mahesh-portrait.webp",
  // Short descriptor shown as a pill above the hero headline.
  kicker: "Building AI systems in enterprise healthcare",
  social: {
    linkedin: "https://www.linkedin.com/in/mahesh-babu-samudrala-05b4449b",
    github: "https://github.com/smahesh25",
  },
} as const;

export const stats = [
  { value: "14+", label: "Years in software", detail: "Engineer → AI engineering leader" },
  { value: "40+", label: "Engineers led", detail: "Across AI, data and platform teams" },
  { value: "$45M+", label: "Program scope", detail: "Portfolios owned or delivered into" },
  { value: "1.7M", label: "Annual visits served", detail: "On platforms I helped deliver" },
] as const;

/** Stack ticker shown under the hero. */
export const techMarquee = [
  "Python",
  "TypeScript",
  "Next.js",
  "React",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "Agno",
  "CrewAI",
  "Vercel AI SDK",
  "OpenAI",
  "Azure AI",
  "Apache Kafka",
  "MongoDB",
  "PostgreSQL",
  "Snowflake",
  "Docker",
  "Kubernetes",
  "Terraform",
  "Spring Boot",
] as const;

/** Delivery philosophy — rendered as a stepped flow. */
export const approach = [
  {
    step: "01",
    title: "Frame the real problem",
    body: "Most AI requests arrive as a solution already chosen. I start by separating the business outcome from the proposed mechanism — often the useful system is not the one originally asked for.",
  },
  {
    step: "02",
    title: "Prototype before promising",
    body: "I build the riskiest slice first, myself, in days not sprints. A working spike answers feasibility questions that architecture documents only defer.",
  },
  {
    step: "03",
    title: "Design for the failure path",
    body: "For anything with humans in the loop, I map escalation and hand-back before the happy path. That constraint shapes the architecture more than the success case does.",
  },
  {
    step: "04",
    title: "Make it boring to operate",
    body: "Tracing, evaluation and cost visibility ship with the feature. A system nobody can debug at 2am is not in production — it is just deployed.",
  },
  {
    step: "05",
    title: "Hand it to the team",
    body: "I write the low-level design, pair through the first implementation, then step back into review. My goal is a team that no longer needs me on the critical path.",
  },
] as const;

export const about = {
  heading: "Leading AI engineering from the front",
  paragraphs: [
    "I'm an AI engineering leader who never stopped building. Over 14+ years I've gone from hands-on full-stack engineer to managing cross-functional teams of AI engineers, data scientists and platform developers — and I still write the low-level design and the first production prototype myself.",
    "My focus is the AI-infused SDLC: multi-agent systems, LLM orchestration, and intelligent developer tooling that compresses delivery cycles instead of just demoing well. I've taken agentic platforms from ideation through POC into production and post-production support, and I've evangelized those frameworks until entire engineering orgs adopted them.",
    "I work the way a forward deployed engineer does — embedded with product and architecture leadership, translating ambiguous business problems into shipped software, fast. I care about measurable outcomes: fewer manual steps, shorter cycles, decisions clinicians and operators actually trust.",
  ],
  highlights: [
    "Multi-agent & agentic AI system architecture",
    "LLM orchestration and production prompt engineering",
    "Platform engineering for regulated, enterprise-scale environments",
    "Team building, mentoring and technical talent development",
  ],
} as const;

export type Metric = { value: string; label: string };

/**
 * A simple layered architecture diagram, rendered as labelled tiers.
 * Kept deliberately abstract — no internal service names.
 */
export type Architecture = {
  caption: string;
  layers: { name: string; nodes: string[] }[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: "Production" | "In development" | "Delivered";
  summary: string;
  impact: string;
  metrics?: Metric[];
  architecture?: Architecture;
  contributions: string[];
  stack: string[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ai-infused-sdlc-platform",
    title: "AI-Infused SDLC Platform",
    category: "Agentic developer tooling",
    status: "Production",
    summary:
      "An internal platform that embeds AI across the software delivery lifecycle, composed of multiple intelligent modules spanning requirements, architecture and test generation at varying maturity levels.",
    impact:
      "Took the platform from a concept slide to an operational production system adopted by cross-functional engineering teams.",
    metrics: [
      { value: "4+", label: "AI modules" },
      { value: "0→Prod", label: "Full lifecycle" },
      { value: "Multi-team", label: "Adoption" },
    ],
    architecture: {
      caption:
        "A shared platform core exposes model access, prompt/schema contracts and tracing to independently shipped capability modules.",
      layers: [
        { name: "Capability modules", nodes: ["Story generation", "Architecture assist", "Test generation"] },
        { name: "Platform core", nodes: ["Prompt & schema registry", "Model gateway", "Tracing & evals"] },
        { name: "Foundation", nodes: ["LLM providers", "Identity & access", "Enterprise data"] },
      ],
    },
    contributions: [
      "Translated an early vision into a full software product with a staged module roadmap.",
      "Drove each capability from ideation through proof-of-concept into production readiness.",
      "Defined the platform architecture and the extensibility model for new AI modules.",
      "Partnered with product and architecture leadership to align capability sequencing with org priorities.",
    ],
    stack: ["Next.js", "TypeScript", "Vercel AI SDK", "OpenAI GPT-4", "Node.js"],
    featured: true,
  },
  {
    slug: "multi-agent-scheduling",
    title: "Multi-Agent Clinical Scheduling System",
    category: "Agentic AI architecture",
    status: "Delivered",
    summary:
      "A first-of-its-kind agentic AI system that orchestrates a team of specialized AI agents to run a complex, multi-party clinical scheduling workflow end to end.",
    impact:
      "Proved that multi-agent orchestration can own a real enterprise workflow — not just a demo path — establishing the reference pattern for agentic systems in the org.",
    metrics: [
      { value: "First", label: "Of its kind in org" },
      { value: "Multi-party", label: "Workflow scope" },
      { value: "End-to-end", label: "Ownership" },
    ],
    architecture: {
      caption:
        "A supervising orchestrator routes work to specialized agents, each with a typed contract and an explicit escalation path back to a human.",
      layers: [
        { name: "Orchestration", nodes: ["Supervisor agent", "State & routing", "Escalation handler"] },
        { name: "Specialist agents", nodes: ["Availability", "Negotiation", "Confirmation", "Notification"] },
        { name: "Integration", nodes: ["Scheduling systems", "Directory services", "Human review queue"] },
      ],
    },
    contributions: [
      "Independently conceived the multi-agent architecture and authored the low-level design.",
      "Implemented the agent orchestration layer and drove it through to completion.",
      "Modeled agent roles, hand-offs and failure/escalation paths for a workflow with human participants.",
      "Set the precedent other teams now follow for applying agentic AI to production workflows.",
    ],
    stack: ["Python", "Agno Agent Framework", "FastAPI", "LLM Orchestration"],
    featured: true,
  },
  {
    slug: "story-generation-engine",
    title: "Intelligent User Story Generation Engine",
    category: "LLM product engineering",
    status: "Production",
    summary:
      "An LLM-powered engine that decomposes high-level features into well-structured user stories complete with Gherkin acceptance criteria.",
    impact:
      "Dramatically accelerated backlog refinement and drove consistency in story quality across multiple delivery teams.",
    metrics: [
      { value: "Gherkin", label: "Structured output" },
      { value: "Multi-team", label: "Rollout" },
      { value: "Production", label: "Status" },
    ],
    architecture: {
      caption:
        "Feature intake is decomposed by a streaming LLM pipeline, then validated against a story schema before anything reaches the backlog.",
      layers: [
        { name: "Intake", nodes: ["Feature description", "Context enrichment"] },
        { name: "Generation", nodes: ["Decomposition prompt", "Streaming completion", "Schema validation"] },
        { name: "Output", nodes: ["User stories", "Gherkin criteria", "Backlog hand-off"] },
      ],
    },
    contributions: [
      "Designed and implemented the generation engine end to end on a streaming AI SDK.",
      "Engineered the prompt and schema strategy that keeps generated stories structurally valid.",
      "Owned the full lifecycle: ideation, POC, production launch and post-production support.",
    ],
    stack: ["Vercel AI SDK", "OpenAI GPT-4", "Next.js", "TypeScript"],
    featured: true,
  },
  {
    slug: "clinical-ai-component-suite",
    title: "Clinical AI Component Suite",
    category: "AI platform leadership",
    status: "Production",
    summary:
      "A suite of reusable, enterprise-grade AI components addressing real healthcare operations problems — clinical summarization, workflow optimization and intelligent scheduling — designed for reuse across multiple platforms.",
    impact:
      "Reduced manual clinical effort and improved accuracy while meeting healthcare compliance and enterprise security requirements.",
    metrics: [
      { value: "8", label: "Engineers led" },
      { value: "Reusable", label: "Across platforms" },
      { value: "Compliant", label: "Healthcare-grade" },
    ],
    architecture: {
      caption:
        "Components are published once and consumed by several enterprise platforms through a shared contract and governance layer.",
      layers: [
        { name: "Consuming platforms", nodes: ["Utilization mgmt", "Care management", "Scheduling"] },
        { name: "Component suite", nodes: ["Clinical summarization", "Workflow optimization", "Intelligent scheduling"] },
        { name: "Governance", nodes: ["PHI controls", "Audit logging", "Model evaluation"] },
      ],
    },
    contributions: [
      "Managed a team of 8 engineers delivering AI-powered clinical capabilities end to end.",
      "Led creation of core components for clinical summarization and workflow optimization.",
      "Directed development of intelligent scheduling algorithms that improved operational efficiency.",
      "Made the architectural calls that let one component set serve several enterprise platforms.",
    ],
    stack: ["LangChain", "LangGraph", "Azure AI Services", "Python", "Microservices"],
    featured: true,
  },
  {
    slug: "authorization-decision-platform",
    title: "AI-Driven Claims Automation Platform",
    category: "AI/ML engineering leadership",
    status: "Production",
    summary:
      "A real-time decision support platform that automates prior-authorization determination, auth matching and gold carding for claims adjudication — applying ML and agentic decisioning on the critical claims path as a reusable enterprise capability.",
    impact:
      "Delivered two concurrent $1.5M initiatives, driving operational efficiency and regulatory compliance across the enterprise claims ecosystem.",
    metrics: [
      { value: "$3M", label: "Combined scope" },
      { value: "6", label: "Engineers led" },
      { value: "Real-time", label: "Decisioning" },
    ],
    architecture: {
      caption:
        "Claims arrive on the real-time path, are enriched with clinical and policy context, then routed through ML scoring and rules before a decision is returned — with low-confidence cases escalated to clinical review.",
      layers: [
        { name: "Intake", nodes: ["Claims adjudication engine", "Authorization request", "Context enrichment"] },
        { name: "Decisioning", nodes: ["ML scoring", "Auth matching", "Gold carding", "Policy rules"] },
        { name: "Outcome", nodes: ["Automated determination", "Clinical review queue", "Audit trail"] },
      ],
    },
    contributions: [
      "Lead a team of 6 engineers delivering AI-driven claims automation end to end.",
      "Own architecture for a real-time decisioning system on the critical claims path, including model evaluation and confidence thresholds.",
      "Designed escalation to clinical review for low-confidence cases, keeping humans in the loop where determinations carry consequences.",
      "Set sprint cadence, milestones, coding standards, deployment procedures and quality targets.",
      "Report progress to senior leadership and manage stakeholder expectations throughout.",
    ],
    stack: ["Python", "ML Scoring", "Spring Boot", "Apache Kafka", "MongoDB", "Microservices"],
    featured: true,
  },
  {
    slug: "visual-agent-builder",
    title: "Visual AI Agent Builder",
    category: "AI democratization",
    status: "Production",
    summary:
      "A low-code AI playground that lets any engineer on the platform compose AI agents through a drag-and-drop interface, without deep AI infrastructure knowledge.",
    impact:
      "Democratized AI experimentation — engineers prototype and iterate on agent workflows in hours instead of waiting on a specialist team.",
    metrics: [
      { value: "Low-code", label: "Agent authoring" },
      { value: "Org-wide", label: "Availability" },
      { value: "Hours", label: "Time to prototype" },
    ],
    contributions: [
      "Introduced and integrated a visual agent-building layer into an existing AI platform.",
      "Stood up the shared playground environment for cross-team prototyping.",
      "Evangelized adoption across engineering teams and supported onboarding.",
    ],
    stack: ["Flowise AI", "Node.js", "LLM Orchestration", "Docker"],
    featured: false,
  },
  {
    slug: "quality-safety-dashboard",
    title: "Quality & Patient Safety Dashboard",
    category: "Rapid full-stack delivery",
    status: "Production",
    summary:
      "A program dashboard for quality and patient safety reporting, fully integrated with backend services and deployed to production.",
    impact:
      "Shipped in a two-day turnaround under pressure, with no compromise on integration quality or production readiness.",
    metrics: [
      { value: "2 days", label: "Concept to prod" },
      { value: "Solo", label: "Full stack" },
      { value: "Live data", label: "Backend integrated" },
    ],
    contributions: [
      "Built the full stack — UI, backend integration and deployment — solo.",
      "Integrated live backend services rather than shipping a mock-data prototype.",
      "Carried it all the way to production within the two-day window.",
    ],
    stack: ["React", "Next.js", "Node.js", "REST APIs"],
    featured: false,
  },
  {
    slug: "virtual-care-platform",
    title: "National Virtual Care Platform",
    category: "Engineering leadership",
    status: "Production",
    summary:
      "A digital clinic offering same-day virtual visits across all 50 states, seven days a week, delivered through a national ambulatory network of 1,400+ partner clinics.",
    impact:
      "Serves approximately 1.7 million virtual care visits per year on a platform whose offshore delivery team I built from zero.",
    metrics: [
      { value: "1.7M", label: "Visits per year" },
      { value: "50", label: "States covered" },
      { value: "1,400+", label: "Partner clinics" },
    ],
    contributions: [
      "Built the offshore engineering team from the ground up, including documentation and training materials.",
      "Led technical architecture decisions and approved all code before production deployment.",
      "Owned go/no-go deployment calls for a platform serving millions of patients.",
      "Established coding standards, quality targets, sprint schedules and documentation policy.",
    ],
    stack: ["Angular", "Spring Boot", "Microservices", "Azure", "MongoDB"],
    featured: false,
  },
  {
    slug: "forms-automation-platform",
    title: "Enterprise Forms Automation Platform",
    category: "Platform engineering",
    status: "Delivered",
    summary:
      "An enterprise platform replacing paper and PDF forms with digital submissions that ingest straight into back-end systems, eliminating manual data entry across a large health organization.",
    impact:
      "Removed manual re-keying from high-volume submission workflows across the enterprise.",
    metrics: [
      { value: "6", label: "Engineers led" },
      { value: "Zero", label: "Manual data entry" },
      { value: "Streaming", label: "Ingestion model" },
    ],
    contributions: [
      "Led end-to-end development and delivery with a team of 6 engineers.",
      "Chose the core architecture — change-stream-driven ingestion with an event streaming backbone.",
      "Owned code reviews, deployment approvals and client requirements gathering.",
      "Mentored the team on the streaming and bulk-data processing stack.",
    ],
    stack: ["MongoDB Change Streams", "Apache Kafka", "MapR DB", "Java", "Activ BPM"],
    featured: false,
  },
];

export type Experience = {
  title: string;
  org: string;
  period: string;
  location: string;
  teamSize?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    title: "Lead / Sr Manager — AI & ML Engineering",
    org: "Optum Health",
    period: "Nov 2025 — Present",
    location: "Minnesota, USA",
    teamSize: "14 engineers across two programs",
    points: [
      "Lead AI-driven claims automation: applying ML and agentic decisioning to prior-authorization matching, gold carding and auth determination on the real-time claims adjudication path.",
      "Own two concurrent $1.5M initiatives delivering automated authorization decisioning as a reusable enterprise capability.",
      "Lead a reusable clinical AI component suite spanning clinical summarization, workflow optimization and intelligent scheduling.",
      "Define technical architecture for AI/ML applications across LLM orchestration, agentic workflows, model evaluation and microservices.",
      "Own end-to-end delivery against timelines, budgets and enterprise quality standards in a regulated healthcare environment.",
      "Drive talent development, upskilling engineers in agentic AI frameworks, ML tooling and cloud AI services.",
    ],
  },
  {
    title: "Manager, Software Engineering — Clinical Platform",
    org: "Optum Health",
    period: "Dec 2022 — Nov 2025",
    location: "Minnesota, USA",
    teamSize: "10 direct reports",
    points: [
      "Led AI transformation across a clinical platform portfolio, introducing agentic frameworks, RAG platforms and multi-agent orchestration.",
      "Managed a ~$6M program budget within a broader $41M platform initiative, covering development, infrastructure, licensing and personnel.",
      "Delivered virtual care, scheduling and communication applications to production on schedule.",
      "Acted as liaison between senior leadership and technical teams, aligning AI initiatives with organizational strategy.",
      "Ran performance reviews, hiring and promotion recommendations, goal setting and career development for all direct reports.",
    ],
  },
  {
    title: "Lead Software Engineer — Virtual Care",
    org: "Optum Global Solutions",
    period: "May 2020 — Dec 2022",
    location: "Hyderabad, India",
    teamSize: "5 engineers",
    points: [
      "Built an offshore engineering team from the ground up for a platform serving ~1.7M virtual visits per year.",
      "Led architecture decisions and approved all code prior to production deployment.",
      "Created the documentation and training program that brought the new team to full delivery capability.",
      "Coordinated with US leadership on requirements, delivery alignment and progress reporting.",
    ],
  },
  {
    title: "Lead Software Engineer — Platform Automation",
    org: "Optum Global Solutions",
    period: "Apr 2018 — Apr 2020",
    location: "Hyderabad, India",
    teamSize: "6 engineers",
    points: [
      "Led development of an enterprise forms automation platform that eliminated manual data entry at scale.",
      "Selected the architecture: change-stream ingestion, event streaming and distributed storage.",
      "Owned code reviews, deployment approvals and direct client requirements gathering.",
      "Mentored engineers on streaming and bulk data processing patterns.",
    ],
  },
  {
    title: "Senior Software Engineer",
    org: "Adaequare Info",
    period: "Sep 2016 — Apr 2018",
    location: "Hyderabad, India",
    teamSize: "8 engineers",
    points: [
      "Built tax compliance and GST billing platforms used for filing individual and business transactions.",
      "Developed registration, licensing and admin portals end to end on Angular and Node.js.",
      "Delivered a mobile-first MLS platform for US real estate professionals and homebuyers.",
      "Owned deployments, code reviews and direct client requirements gathering.",
    ],
  },
  {
    title: "Technical Associate",
    org: "Evoke Technologies",
    period: "Apr 2016 — Sep 2016",
    location: "Hyderabad, India",
    teamSize: "6 engineers",
    points: [
      "Key developer on a visitor-management product delivered in an Agile cycle, from estimation to client delivery.",
      "Built back-end modules across MySQL and MongoDB, plus Google API and payment gateway integrations.",
    ],
  },
  {
    title: "Senior Software Engineer",
    org: "IPay Tech India",
    period: "Jan 2013 — Jan 2016",
    location: "Hyderabad, India",
    teamSize: "12 engineers",
    points: [
      "Built an e-commerce aggregator platform serving order booking and fulfilment for digital goods.",
      "Implemented Least Cost Routing to select optimal external vendors per transaction.",
      "Integrated numerous third-party travel, recharge and payment gateway APIs.",
      "Optimized system performance with NoSQL techniques and mentored team members.",
    ],
  },
  {
    title: "Software Developer",
    org: "CreateTech",
    period: "2012 — 2013",
    location: "Hyderabad, India",
    teamSize: "4–6 engineers",
    points: [
      "Developed real-estate listing and online studio-booking applications on PHP, MySQL and MVC frameworks.",
      "Integrated Google Calendar and Dropbox APIs for scheduling and media delivery.",
      "Ran unit, integration and UAT testing, and provided post-production support.",
    ],
  },
];

export const skillGroups = [
  {
    title: "AI & Agentic Systems",
    skills: [
      "Multi-Agent Architecture",
      "LangChain",
      "LangGraph",
      "CrewAI",
      "Agno",
      "Google Agent Kit",
      "Microsoft Foundry",
      "Vercel AI SDK",
      "OpenAI APIs",
      "Azure AI Services",
      "Hugging Face",
      "Prompt Engineering",
      "RAG",
      "Flowise AI",
    ],
  },
  {
    title: "Languages & Frameworks",
    skills: [
      "Python",
      "TypeScript",
      "JavaScript",
      "Java",
      "Next.js",
      "React",
      "Nest.js",
      "FastAPI",
      "Spring Boot",
      "Node.js",
      "Angular",
      "Tailwind CSS",
      "PHP",
    ],
  },
  {
    title: "Data & Messaging",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQL Server",
      "Snowflake",
      "Apache Kafka",
      "Azure Event Hub",
      "Mongo Change Streams",
      "MapR DB",
    ],
  },
  {
    title: "Cloud & Platform",
    skills: [
      "Microsoft Azure",
      "AWS",
      "Google Cloud",
      "OpenShift",
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "Nginx",
    ],
  },
  {
    title: "Architecture & Practice",
    skills: [
      "Microservices",
      "Event-Driven Architecture",
      "System & Low-Level Design",
      "RESTful APIs",
      "Agile & Scrum",
      "CI/CD",
      "AI-Infused SDLC",
    ],
  },
  {
    title: "Leadership",
    skills: [
      "Team Building & Mentoring",
      "Program & Budget Ownership",
      "Stakeholder Communication",
      "Technology Evangelism",
      "Architecture Governance",
      "Performance Management",
    ],
  },
] as const;

export const certifications = [
  {
    title: "AI Dojo — Generative AI",
    issuer: "Optum Tech University",
    year: "2025",
    badge: "/badge-genai.webp",
  },
  {
    title: "AI Dojo — Advanced Topics in AI",
    issuer: "Optum.ai",
    year: "2026",
    badge: "/badge-advanced-ai.webp",
  },
  {
    title: "AI Dojo — Machine Learning",
    issuer: "Optum.ai",
    year: "2026",
    badge: "/badge-ml.webp",
    note: "Capstone graded Excellent — R² 0.895 regression, 90% F1 macro classification",
  },
  {
    title: "Microsoft Azure — Associate Level",
    issuer: "Microsoft",
    year: "2023",
  },
  {
    title: "AWS — Associate Level",
    issuer: "Amazon Web Services",
    year: "2023",
  },
] as const;

export const education = [
  {
    degree: "B.Tech, Electronics & Communications Engineering",
    school: "Aurora's Technological and Research Institute, JNTU",
    location: "Hyderabad, India",
  },
] as const;

export const competencies = [
  {
    title: "Ideation to Production",
    body: "Full lifecycle ownership — concept, POC, production launch and post-production support. I don't hand off at the demo.",
  },
  {
    title: "Forward Deployed Delivery",
    body: "Embedded with product and architecture leadership, turning ambiguous problems into shipped software on short cycles.",
  },
  {
    title: "Multi-Agent System Design",
    body: "Architecting agent roles, hand-offs and escalation paths for workflows that include real humans and real consequences.",
  },
  {
    title: "Rapid Technology Adoption",
    body: "I learn a framework, ship production code on it, then become the SME other teams come to.",
  },
  {
    title: "Platform Evangelism",
    body: "Driving adoption of new technologies across engineering orgs — tooling only matters if people actually use it.",
  },
  {
    title: "Regulated-Scale Engineering",
    body: "Enterprise security, healthcare compliance and reliability requirements treated as design inputs, not afterthoughts.",
  },
] as const;

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Stack" },
  // Writing lives on its own domain/repo — see README "Other domains".
  { href: "https://maheshsamudrala.blog", label: "Writing", external: true },
  { href: "/#contact", label: "Contact" },
] as const;
