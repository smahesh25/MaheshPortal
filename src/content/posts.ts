/**
 * Blog posts. Add an entry here and it appears on /blog and at /blog/<slug>.
 * `body` is an array of paragraphs; strings starting with "## " render as a heading.
 */
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO — YYYY-MM-DD
  readingTime: string;
  tags: string[];
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "shipping-multi-agent-systems",
    title: "What it actually takes to ship a multi-agent system",
    description:
      "Multi-agent demos are easy. Multi-agent systems that own a real workflow — with humans, deadlines and consequences — are a different engineering problem.",
    date: "2026-12-30",
    readingTime: "6 min read",
    tags: ["Agentic AI", "Architecture"],
    body: [
      "Every multi-agent demo looks the same: a clean prompt, three agents that politely take turns, and a result that lands on the happy path. Production is where that illusion breaks. The moment a real workflow depends on your agents — one with human participants, external systems and a deadline — the interesting problems start.",
      "## Agents are services, not personalities",
      "The most useful reframe I've found: stop thinking of agents as characters and start treating them as services with a contract. Each agent needs a defined responsibility, a typed input and output, and an explicit failure mode. If you cannot write down what an agent returns when it fails, you don't have an agent — you have a prompt and some optimism.",
      "## Design the escalation path first",
      "In any workflow that touches real people, the question that matters is not \"what does the system do when it works?\" but \"what does it do when it doesn't?\" Before writing orchestration logic, I map every point where the system must hand control back to a human, and what state it hands over. That map constrains the architecture far more usefully than the happy path does.",
      "## Determinism where you can afford it",
      "Not every step needs a model. Routing, validation, retries and state transitions are usually better as plain code. Reserve model calls for the steps that genuinely require judgment. The systems that hold up in production tend to be mostly deterministic scaffolding with a few well-placed reasoning steps — not an LLM calling an LLM calling an LLM.",
      "## Observability is the whole game",
      "When something goes wrong in a multi-agent run, \"the AI got it wrong\" is not a diagnosis. You need the full trace: which agent ran, what it received, what it returned, how long it took, what it cost. Without that, debugging is guesswork and improvement is impossible. Build the trace view before you build the third agent.",
      "The teams that succeed with agentic AI aren't the ones with the cleverest prompts. They're the ones who treated it as a distributed systems problem that happens to involve language models.",
    ],
  },
  {
    slug: "ai-infused-sdlc",
    title: "The AI-infused SDLC is a platform problem, not a tooling problem",
    description:
      "Handing engineers an AI assistant doesn't change how software gets delivered. Changing the lifecycle itself does.",
    date: "2026-12-15",
    readingTime: "5 min read",
    tags: ["AI-Infused SDLC", "Platform Engineering"],
    body: [
      "Most organizations adopting AI in engineering start by buying licenses. Everyone gets an assistant, usage dashboards look healthy, and delivery metrics stay exactly where they were. The gap between \"engineers use AI\" and \"the organization delivers differently\" is where the real work lives.",
      "## Target the lifecycle, not the keystroke",
      "Code completion helps an individual engineer in the moment. It does not help a team that spends three weeks refining a backlog, or that discovers an architectural problem during integration testing. The highest-leverage AI investments sit at the seams of the lifecycle — requirements decomposition, architectural review, test generation — where work queues up and context gets lost.",
      "## Structured output beats conversational output",
      "An assistant that produces a paragraph of advice creates a reading task. A system that produces a validated user story with Gherkin acceptance criteria, conforming to a schema your tooling already understands, creates leverage. Investing in output structure — schemas, validation, retry-on-mismatch — is what turns an AI feature into infrastructure.",
      "## Adoption is an engineering requirement",
      "A platform nobody uses is a failed platform, regardless of its architecture. I treat evangelism as part of delivery: pairing with teams, writing the onboarding docs, sitting in the first retrospectives. The engineering effort to make a capability discoverable and trustworthy is usually comparable to the effort to build it.",
      "## Measure cycle time, not token spend",
      "The metrics that justify AI platform investment are the delivery metrics you already track: time from feature intake to refined backlog, defect escape rate, cycle time per story. If those don't move, the platform isn't working — however impressive the demos were.",
    ],
  },
  {
    slug: "leading-while-building",
    title: "Leading engineering teams without putting the keyboard down",
    description:
      "The conventional path says managers stop coding. In AI engineering, that trade costs more than it saves.",
    date: "2026-11-28",
    readingTime: "4 min read",
    tags: ["Leadership", "Engineering Management"],
    body: [
      "The standard advice for new engineering managers is to step away from the code — your job is now people and process, and hands-on work is a distraction from both. In most contexts that advice is correct. In fast-moving AI engineering, I've found it costs more than it saves.",
      "## The technology moves faster than secondhand knowledge",
      "Frameworks in this space turn over in months. A leader whose understanding comes entirely from status updates and architecture decks is making decisions on a model of reality that's two quarters stale. Building the first prototype myself is not nostalgia — it's how I keep the ability to tell an achievable plan from an optimistic one.",
      "## Build the prototype, not the product",
      "The failure mode is obvious: a manager who takes critical-path work, then becomes a bottleneck when leadership duties take over. The version that works is narrow — I take the ambiguous spike nobody can scope yet, prove the approach, write the low-level design, and hand a de-risked path to the team. My code ships to the team, not usually to production.",
      "## Credibility compounds",
      "When you've read the framework docs and hit the same wall your engineers are hitting, technical conversations change character. Architecture reviews become collaborative instead of performative. Engineers raise problems earlier because they expect the discussion to be useful. That trust is hard to build any other way.",
      "## Know what you're trading",
      "This only works if the people work stays genuinely first. Reviews, growth plans, hiring, and unblocking the team are the actual job, and they happen before any of the building. The hands-on work fits in the margins — and it has to stay there.",
    ],
  },
];

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(iso: string) {
  // Parse explicitly to avoid timezone shifting the displayed day.
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
