/**
 * Single source of truth for all site content.
 *
 * NOTE: Internal program/product codenames are deliberately genericized here.
 * Describe capability, architecture and scale — never the internal project name.
 */

export const site = {
  name: "Mahesh Babu Samudrala",
  shortName: "Mahesh Samudrala",
  initials: "MS",
  role: "AI Engineering Leader & Forward Deployed Engineer",
  tagline:
    "I lead AI engineering teams and build the systems myself — taking agentic AI platforms from whiteboard to production inside one of the largest healthcare enterprises in the world.",
  location: "Minnesota, USA",
  url: "https://maheshsamudrala.com",
  email: "samudrala.maheshbabu@gmail.com",
  resumePath: "/MaheshBabu_Samudrala_Resume.pdf",
  availability: "Open to AI leadership & forward-deployed engineering roles",
  social: {
    // TODO: replace with your real profile URLs
    linkedin: "https://www.linkedin.com/in/maheshbabu-samudrala",
    github: "https://github.com/maheshbabu-samudrala",
  },
} as const;

export const stats = [
  { value: "14+", label: "Years in software", detail: "Engineering & delivery leadership" },
  { value: "40+", label: "Engineers led", detail: "Across AI, data and platform teams" },
  { value: "$45M+", label: "Program scope", detail: "Portfolios owned or delivered into" },
  { value: "1.7M", label: "Annual visits served", detail: "On platforms I helped deliver" },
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

export type Project = {
  slug: string;
  title: string;
  category: string;
  status: "Production" | "In development" | "Delivered";
  summary: string;
  impact: string;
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
    title: "Real-Time Authorization Decision Platform",
    category: "Enterprise delivery leadership",
    status: "Production",
    summary:
      "A real-time decision support platform automating prior-authorization and auth-matching workflows for claims adjudication, built as a reusable enterprise micro-asset.",
    impact:
      "Delivered two concurrent $1.5M initiatives, driving operational efficiency and regulatory compliance across the enterprise claims ecosystem.",
    contributions: [
      "Managed a team of 6 engineers and owned end-to-end delivery of both initiatives.",
      "Made architectural decisions for a real-time decisioning system on the critical claims path.",
      "Set sprint cadence, milestones, coding standards, deployment procedures and quality targets.",
      "Reported progress to senior leadership and managed stakeholder expectations throughout.",
    ],
    stack: ["Spring Boot", "Java", "Apache Kafka", "MongoDB", "Microservices"],
    featured: false,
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
    title: "Manager, Software Engineering — AI Platforms",
    org: "Optum Health",
    period: "Nov 2025 — Present",
    location: "Minnesota, USA",
    teamSize: "14 engineers across two programs",
    points: [
      "Lead two concurrent AI engineering programs: a reusable clinical AI component suite and a real-time authorization decisioning platform.",
      "Define technical architecture for AI-driven applications spanning LLM orchestration, agentic workflows and microservices.",
      "Own end-to-end delivery against timelines, budgets and enterprise quality standards in a regulated healthcare environment.",
      "Drive talent development, upskilling engineers in agentic AI frameworks and cloud AI services.",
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
    title: "Software Engineer → Senior Engineer",
    org: "Earlier roles",
    period: "2011 — 2018",
    location: "India",
    points: [
      "Built client-server and web applications across Java, Spring, Angular and MVC frameworks.",
      "Integrated third-party and social APIs over OAuth, including wearable health device platforms.",
      "Worked across the full SDLC in Agile and Scrum teams, from requirements through maintenance.",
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
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/blog", label: "Writing" },
  { href: "/#contact", label: "Contact" },
] as const;
