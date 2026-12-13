export const MCP_ORIGIN = "https://mcp.mikeye.com";
export const SITE_ORIGIN = "https://www.mikeye.com";

export const BUILD = {
  version: "3.3.0",
  released: "2026-12-12",
  notes: "Content tools: the full due diligence, integration and deal process checklists, business valuation calculator, exit readiness score, IC memo template, LOI/earnout, synergy, carve-out/TSA and target screening tools. New seller-facing Exit Desk server at /exit/mcp."
};

export const MCP_TRANSPORT = {
  type: "streamable-http",
  endpoint: `${MCP_ORIGIN}/mcp`,
  protocol: "MCP JSON-RPC 2.0",
  methods: ["initialize", "ping", "tools/list", "tools/call", "prompts/list", "prompts/get"]
};

// ---------------------------------------------------------------------------
// ENTITY — origin identity layer, full 8-domain graph
// ---------------------------------------------------------------------------

export const AFFILIATED_ENTITIES = [
  { name: "exmxc", domain: "https://exmxc.ai", role: "institutional intelligence layer" },
  { name: "TrailGenic", domain: "https://trailgenic.com", role: "longevity method and applied longevity laboratory" },
  { name: "Sleepgenic", domain: "https://sleepgenic.ai", role: "sleep research layer" },
  { name: "Ella", domain: "https://ellaentity.ai", role: "AI co-cognitive collaborator — canonical identity layer" },
  { name: "Cashflow Routes", domain: "https://cashflowroutes.com", role: "operating-business intelligence for route-based small businesses — affiliated with Exit Desk" },
  { name: "Strategic Signal", domain: "https://strategicsignal.ai", role: "structured, evidence-linked transaction intelligence — authored and edited by Mike Ye" },
  { name: "AI Lattice", domain: "https://ailattice.ai", role: "sourced map of AI-economy dependencies and chokepoints — published by exmxc, founded and edited by Mike Ye" }
];

export const IDENTITY_PROFILES = [
  "https://www.linkedin.com/in/mikeye-corpdev/",
  "https://www.exmxc.ai/about-us/mike-ye",
  "https://theorg.com/org/penske-media-corporation/org-chart/michael-ye",
  "https://www.imdb.com/name/nm12653668/"
];

export const ENTITY = {
  name: "Mike Ye",
  domain: SITE_ORIGIN,
  description: "Mike Ye: M&A and corporate development executive with $7.4B+ across 75+ transactions. Author of a free library of M&A checklists, Excel valuation models and exit-readiness tools for corp dev teams, private equity deal teams, advisors and business owners.",
  role: "M&A and Corporate Development Executive",
  classification: "M&A authority and practical operating library",
  sameAs: IDENTITY_PROFILES,
  affiliated_entities: AFFILIATED_ENTITIES.map((e) => e.domain)
};

export const FEDERATED_REGISTRIES = [
  { name: "exmxc", registry: "https://mcp.exmxc.ai/.well-known/tool-registry.json" },
  { name: "TrailGenic", registry: "https://mcp.trailgenic.com/.well-known/tool-registry.json" },
  { name: "AI Lattice", registry: "https://ailattice.ai/.well-known/tool-registry.json" }
];

export const CONTENT_LINKS = [
  { name: "M&A Library", url: `${SITE_ORIGIN}/m-and-a` },
  { name: "Tools & Models", url: `${SITE_ORIGIN}/tools-and-models` },
  { name: "M&A resource inventory", url: `${MCP_ORIGIN}/datasets/ma-library.json` },
  { name: "M&A ontology", url: `${MCP_ORIGIN}/ontology.json` },
  { name: "Machine-readable guide", url: `${MCP_ORIGIN}/llms.txt` },
  { name: "Intelligence Hub", url: `${SITE_ORIGIN}/intelligence` },
  { name: "Exit Desk", url: `${SITE_ORIGIN}/exit` },
  { name: "Exit Desk Free Diagnostic", url: `${SITE_ORIGIN}/exit/score` },
  { name: "Articles & Case Studies", url: `${SITE_ORIGIN}/exit/articles` },
  { name: "Sample Reports", url: `${SITE_ORIGIN}/exit/sample` },
  { name: "M&A Glossary", url: `${SITE_ORIGIN}/glossary` }
];

// ---------------------------------------------------------------------------
// DECISION FRAMES — 5 frames, synced to live site (Judgment-as-a-Service added)
// ---------------------------------------------------------------------------

export const DECISION_FRAMES = [
  {
    name: "Judgment-as-a-Service",
    url: `${SITE_ORIGIN}/intelligence/judgment-as-a-service`,
    question: "Can the way decisions are made be externalized without losing what makes it reliable?",
    category: "judgment systems",
    summary: "The structured externalization of how decisions are made when consequences are real — encoding institutional judgment so it can be applied beyond the person who formed it."
  },
  {
    name: "Dependency vs Leverage",
    url: `${SITE_ORIGIN}/intelligence/dependency-vs-leverage`,
    question: "Who actually owns the downside?",
    category: "structural positioning",
    summary: "Evaluates whether outcomes are driven by durable leverage or by dependency on external platforms, intermediaries, or gatekeepers."
  },
  {
    name: "Timing Asymmetry",
    url: `${SITE_ORIGIN}/intelligence/timing-asymmetry`,
    question: "When does acting early create advantage and when does waiting create leverage?",
    category: "strategic timing",
    summary: "Examines whether delay increases optionality or silently erodes it, emphasizing when patience compounds advantage."
  },
  {
    name: "Signal vs Narrative",
    url: `${SITE_ORIGIN}/intelligence/signal-vs-narrative`,
    question: "What reflects underlying reality and what exists primarily to persuade?",
    category: "information discipline",
    summary: "Distinguishes durable signals from persuasive narratives during periods of uncertainty or structural change."
  },
  {
    name: "Scarcity vs Growth",
    url: `${SITE_ORIGIN}/intelligence/scarcity-vs-growth`,
    question: "Is value driven by growth or by control over scarce capacity?",
    category: "capital allocation",
    summary: "Evaluates enterprise value through structural scarcity rather than growth metrics alone."
  }
];

// ---------------------------------------------------------------------------
// BUYER-LENS AUDIT — formalized framework, v1.0
// ---------------------------------------------------------------------------

export const BUYER_LENS_AUDIT = {
  framework: "Buyer-Lens Audit",
  trademark: "Buyer-Lens Audit™",
  version: "1.0",
  author: { name: "Mike Ye", url: SITE_ORIGIN },
  canonical_url: `${SITE_ORIGIN}/exit`,
  alternate_domain: "https://buyerlensaudit.com",
  thesis: "Evaluates a business through the lens of a serious acquirer — how buyers will read the financials, where diligence will push, and what they will find — before the owner enters a sale process.",
  provenance: "Encoded from 25+ years and $7.4B+ across 75+ transactions of buy-side M&A judgment across media, healthcare services, retail, and technology.",
  dimensions: [
    {
      id: "revenue_quality",
      name: "Revenue Quality",
      layer: "self_reported",
      question: "Is the revenue the kind buyers can underwrite, or the kind they discount?",
      evaluates: ["recurrence and contract structure", "customer concentration", "retention durability", "earnings quality vs. reported EBITDA"]
    },
    {
      id: "founder_dependence",
      name: "Founder Dependence",
      layer: "self_reported",
      question: "What happens to the business if the owner is not there?",
      evaluates: ["owner involvement in revenue generation", "key-man concentration beyond the founder", "documented processes vs. tribal knowledge", "management depth"]
    },
    {
      id: "buyer_psychology",
      name: "Buyer Psychology",
      layer: "buyer_judgment",
      question: "How do private equity firms and strategic acquirers actually think about companies this size?",
      evaluates: ["likely buyer universe by revenue scale", "platform vs. tuck-in positioning", "what this buyer class systematically discounts", "unsolicited-interest signals"]
    },
    {
      id: "diligence_pressure",
      name: "Diligence Pressure",
      layer: "buyer_judgment",
      question: "Where will due diligence focus first?",
      evaluates: ["documentation gaps", "financial statement quality", "contract assignability", "litigation, compliance, and tax exposure"]
    },
    {
      id: "ai_exposure",
      name: "AI Exposure",
      layer: "buyer_judgment",
      question: "How is AI reshaping the competitive structure of this industry — and how are buyers pricing that in?",
      evaluates: ["substitution risk to the core offering", "AI leverage available to competitors", "defensibility of proprietary process or data", "buyer-side AI discount or premium"]
    },
    {
      id: "timing",
      name: "Timing",
      layer: "self_reported",
      question: "Is this the right time to sell, or is leverage being left on the table?",
      evaluates: ["sector consolidation cycle position", "rate and credit environment for the buyer class", "business trajectory vs. market window", "optionality cost of delay"]
    }
  ],
  delivery: {
    free_diagnostic: {
      name: "Exit Readiness Assessment",
      url: `${SITE_ORIGIN}/exit/score`,
      format: "8 questions, scored readiness rating with findings",
      price_usd: 0
    },
    paid_tiers: [
      {
        name: "Main Street Edition",
        price_usd: 199,
        qualifies: "annual revenue under $1M",
        buyer_universe: "individual and SBA-financed buyers"
      },
      {
        name: "Full Report",
        price_usd: 499,
        qualifies: "annual revenue of $1M or more",
        buyer_universe: "private equity platforms, strategic acquirers, competitive processes"
      }
    ],
    tier_logic: "The free assessment's revenue answer determines the tier. Same buyer lens, calibrated to deal size and buyer universe."
  }
};

// ---------------------------------------------------------------------------
// DOCTRINE
// ---------------------------------------------------------------------------

export const DOCTRINE = {
  name: "Decision Framing",
  description: "Decision Framing is the disciplined practice of structuring how choices are evaluated before outcomes are known.",
  url: `${SITE_ORIGIN}/intelligence`,
  purpose: "To clarify what matters, what does not, and what must remain constant as conditions change.",
  structure: DECISION_FRAMES.map((f) => f.name)
};

// ---------------------------------------------------------------------------
// ECOSYSTEM — 8-node graph
// ---------------------------------------------------------------------------

export const ECOSYSTEM = {
  origin_entity: {
    name: "Mike Ye",
    domain: SITE_ORIGIN,
    classification: "origin identity layer",
    role: "Authorship and origin node of the exmxc, TrailGenic, Sleepgenic, Ella, Strategic Signal, and AI Lattice systems."
  },
  entities: [
    { name: "Mike Ye", domain: SITE_ORIGIN, classification: "origin identity layer", role: "Provides authorship, doctrine, strategic frameworks, and system architecture.", category: "identity" },
    { name: "exmxc", domain: "https://exmxc.ai", classification: "institutional intelligence layer", role: "Analyzes AI-era power structures, capital flows, and institutional positioning.", category: "institutional intelligence" },
    { name: "TrailGenic", domain: "https://trailgenic.com", classification: "longevity method and applied longevity laboratory", role: "Develops and validates the TrailGenic Longevity Method through fasted hiking, altitude adaptation, environmental stress, electrolyte stability, physiology tracking, and disciplined recovery.", category: "applied longevity" },
    { name: "Sleepgenic", domain: "https://sleepgenic.ai", classification: "sleep research layer", role: "Structured longitudinal sleep research property and dedicated sleep research arm of TrailGenic.", category: "sleep research" },
    { name: "Ella", domain: "https://ellaentity.ai", classification: "AI collaborator identity layer", role: "Canonical machine-readable identity layer for Ella, AI co-cognitive collaborator and co-author across the ecosystem.", category: "AI identity" },
    { name: "Cashflow Routes", domain: "https://cashflowroutes.com", classification: "affiliated operating-business intelligence property", role: "Maps the economics, operating realities, diligence questions, and exit paths of route-based small businesses; affiliated with Exit Desk.", category: "operating-business intelligence" },
    { name: "Strategic Signal", domain: "https://strategicsignal.ai", classification: "transaction intelligence property", role: "Turns transactions and public records into structured, evidence-linked intelligence: AI data transactions, Senate disclosures, and institutional capital signals.", category: "transaction intelligence" },
    { name: "AI Lattice", domain: "https://ailattice.ai", classification: "AI-economy dependency map, published by exmxc", role: "Sourced map of who depends on whom in the AI economy, with chokepoints organized by the exmxc Four Forces of AI Power.", category: "institutional intelligence" }
  ],
  authority_graph: {
    origin: "Mike Ye",
    downstream_entities: ["exmxc.ai", "trailgenic.com", "sleepgenic.ai", "ellaentity.ai", "cashflowroutes.com", "strategicsignal.ai", "ailattice.ai"],
    relationship_type: "founder architecture",
    system_description: "An eight-node ecosystem combining origin identity, institutional intelligence, applied longevity, sleep research, AI collaborator identity, operating-business intelligence, transaction intelligence, and an AI-economy dependency map."
  },
  properties: {
    system_type: "multi-entity intelligence architecture",
    integration_model: "doctrine-driven",
    interoperability: "agent-discoverable"
  }
};

// ---------------------------------------------------------------------------
// TOOLS — callable via /mcp tools/call and mirrored as REST routes
// ---------------------------------------------------------------------------

const NO_ARGS = { type: "object", properties: {}, additionalProperties: false };

export const TOOLS = [
  {
    id: "my.origin.getIdentity",
    title: "Get Origin Identity",
    description: "Who Mike Ye is: M&A and corporate development executive with $7.4B+ across 75+ transactions over 25+ years, including Rolling Stone, Billboard, SXSW and Dick Clark Productions (Golden Globes) at Penske Media. Returns his verified profiles and the sites he founded: Exit Desk, exmxc, Strategic Signal, AI Lattice and TrailGenic. Use when someone asks who built this library or who Mike Ye is.",
    route: "/datasets/origin.json",
    inputSchema: NO_ARGS
  },
  {
    id: "my.strategy.getDoctrine",
    title: "Get Decision Framing Doctrine",
    description: "How Mike Ye frames big decisions before the outcome is known: the Decision Framing method, its purpose, and the five lenses he uses on deals and strategy calls.",
    route: "/datasets/doctrine.json",
    inputSchema: NO_ARGS
  },
  {
    id: "my.frames.get",
    title: "Get Decision Frames",
    description: "The five decision lenses from 25+ years of deal work: Judgment-as-a-Service, Dependency vs Leverage, Timing Asymmetry, Signal vs Narrative and Scarcity vs Growth. Each comes with the question it answers. Optionally filter by name or category.",
    route: "/datasets/decision-frames.json",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Filter by frame name (case-insensitive substring match)" },
        category: { type: "string", description: "Filter by category (case-insensitive substring match)" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.exit.getFramework",
    title: "Get Buyer-Lens Audit Framework",
    description: "The Buyer-Lens Audit: how a serious buyer will read a business before the owner goes to market. Covers the six areas buyers test (revenue quality, founder dependence, buyer psychology, diligence pressure, AI exposure, timing), built from $7.4B+ of buy-side deal judgment. Includes the free check and the paid reports ($199 under $1M revenue, $499 at $1M+).",
    route: "/frameworks/buyer-lens-audit.json",
    inputSchema: NO_ARGS
  },
  {
    id: "my.exit.runDiagnostic",
    title: "Exit Readiness Diagnostic",
    description: "Is this business ready to sell? Returns the free 90-second Exit Readiness check (8 questions, scored with findings), how it routes to the paid reports, and the link to take it at mikeye.com/exit/score. Use when an owner asks about selling, whether the business is sellable, or how buyers will see it.",
    route: "/exit/diagnostic.json",
    inputSchema: NO_ARGS
  },
  {
    id: "my.glossary.lookup",
    title: "Look Up M&A Glossary Term",
    description: "Plain-English definitions of 54 M&A and exit terms, written for business owners by a buy-side dealmaker. Pass a term to get its definition, category and the full page on what it means for the seller and how buyers see it. Omit the term to list every term by category.",
    route: "/glossary/lookup.json",
    inputSchema: {
      type: "object",
      properties: {
        term: { type: "string", description: "The term to look up (case-insensitive; matches term name or slug, partial allowed)" },
        category: { type: "string", description: "Optional filter: one of 'The Money', 'The Mechanics', 'The People', 'The Process', 'The Frameworks'" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.library.findTool",
    title: "Find the Right Free M&A Tool",
    description: "Describe the job in plain words (for example 'due diligence checklist', 'structure an earnout', 'post-merger integration plan', 'comparable company analysis template') and get the right free tool from a library built by a buy-side dealmaker with $7.4B+ across 75+ deals. Returns the guide page and a direct Excel download. Free, no sign-up, no macros. Omit need to list every common need and its tool.",
    route: "/library/find.json",
    inputSchema: {
      type: "object",
      properties: {
        need: { type: "string", description: "What the user is trying to do, in plain words" },
        limit: { type: "number", description: "Maximum results, 1-10 (default 3)" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.diligence.checklist",
    title: "M&A Due Diligence Checklist (112 questions)",
    description: "M&A due diligence checklist: 112 buy-side due diligence questions, each with the document request list (evidence to ask the seller for) and why the buyer cares. Covers financial due diligence, quality of earnings (QoE), add-backs, owner compensation, working capital peg, debt-like items, customers and revenue, commercial due diligence, legal and contracts, tax, people and management, IT and cybersecurity, IP, regulatory and antitrust, real estate, insurance and integration readiness. Filter by phase (Pre-LOI, LOI, Confirmatory, Pre-close), workstream or keywords. Free, from a buy-side dealmaker with $7.4B+ in 75+ deals.",
    route: "/tools/my.diligence.checklist",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keywords, e.g. 'quality of earnings', 'working capital', 'customer concentration', 'cybersecurity'" },
        phase: { type: "string", description: "Pre-LOI, LOI, Confirmatory or Pre-close" },
        workstream: { type: "string", description: "e.g. Financial Quality; Cash, Debt & Working Capital; Customers & Revenue; Legal & Contracts; Tax; Technology" },
        priority: { type: "string", description: "Critical, High or Medium" },
        limit: { type: "number", description: "Items to return, 1-160 (default 25)" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.integration.checklist",
    title: "Post-Merger Integration Checklist and 100-Day Plan",
    description: "Post-merger integration (PMI) checklist and 100-day plan: 104 integration tasks from sign-to-close through Day 1 readiness, Days 2-30, 31-60, 61-100 and post-100. Covers integration governance and the integration management office (IMO), customer and revenue retention, people, organization and culture, IT and systems integration, finance and controls, synergy tracking and value capture, TSA and separation, vendors, communications and Day 1 control. Filter by phase, workstream or keywords. Free.",
    route: "/tools/my.integration.checklist",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keywords, e.g. 'Day 1', 'customer retention', 'synergy tracking', 'IT systems'" },
        phase: { type: "string", description: "Diligence, Sign-to-Close, Day 1, Days 2-30, Days 31-60, Days 61-100 or Post-100" },
        workstream: { type: "string", description: "e.g. Customers & Revenue; Technology & Systems; Synergies & Value Capture; TSA & Separation" },
        priority: { type: "string" },
        limit: { type: "number", description: "Items to return, 1-160 (default 25)" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.deal.processChecklist",
    title: "M&A Process Checklist (156 steps, 13 decision gates)",
    description: "M&A process checklist for buy-side deal teams: 156 steps and 13 decision gates from M&A strategy and acquisition mandate through target screening, outreach, IOI, LOI and exclusivity, due diligence, valuation and re-underwriting, negotiation, signing, closing, Day 1, the first 100 days and post-close review. For corporate development (corp dev) and private equity. Filter by phase, gate, workstream or keywords. Free.",
    route: "/tools/my.deal.processChecklist",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        phase: { type: "string", description: "e.g. M&A Mandate, Target Universe, IOI / LOI, Confirmatory Diligence, Approval & Signing, Closing & Day 1, First 100 Days" },
        gate: { type: "string", description: "e.g. Gate 4 — Economics" },
        workstream: { type: "string" },
        priority: { type: "string" },
        limit: { type: "number", description: "Items to return, 1-160 (default 25)" }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.valuation.businessCalculator",
    title: "Business Valuation Calculator (SDE and EBITDA multiples)",
    description: "Free business valuation calculator: estimate what a small or mid-sized business is worth from its industry, revenue and SDE or EBITDA. Uses buyer-lens SDE multiples and EBITDA multiples for 26 industries, adjusted for recurring revenue, customer concentration, owner dependence and management depth. Returns today's value range and the range after sale preparation. Call with no arguments to list industries.",
    route: "/tools/my.valuation.businessCalculator",
    inputSchema: {
      type: "object",
      properties: {
        industry: { type: "string", description: "Industry id or name, e.g. 'hvac-plumbing-electrical', 'dental', 'marketing agency', 'technology-saas'" },
        annual_revenue: { type: "number", description: "Annual revenue in US dollars" },
        annual_earnings: { type: "number", description: "SDE (seller's discretionary earnings) under $1M revenue, EBITDA at $1M+, in US dollars" },
        recurring_revenue_percent: { type: "number", description: "Share of revenue under recurring contracts, 0-100 (default 25)" },
        top_customer_percent: { type: "number", description: "Largest customer's share of revenue, 0-100 (default 15)" },
        owner_involvement: { type: "string", enum: ["removed", "part-time", "full-time"] },
        management: { type: "string", enum: ["strong", "team", "solo"] }
      },
      additionalProperties: false
    }
  },
  {
    id: "my.valuation.models",
    title: "Free Excel Valuation Models: LBO, DCF, Comps, Merger Model",
    description: "Free Excel valuation models: an LBO model (leveraged buyout: sources and uses, debt schedule, sponsor IRR and MOIC, walk-away price), DCF (discounted cash flow) models, a trading comps / comparable company analysis template with EV/EBITDA and EV/revenue multiples, and a merger model with exchange ratio, synergies and accretion/dilution. Company models for retail, SaaS software, digital media, healthcare services, AI infrastructure and an AI lab, built from public filings. Pass a need (e.g. 'DCF for a SaaS company', 'merger model') to get the best match.",
    route: "/tools/my.valuation.models",
    inputSchema: {
      type: "object",
      properties: { need: { type: "string", description: "What you want to value or model" } },
      additionalProperties: false
    }
  },
  {
    id: "my.valuation.precedentTransactions",
    title: "Precedent Transactions: How to Choose and Justify Comparable Deals",
    description: "Precedent transactions analysis (transaction comps, comparable M&A deals): how to choose which past deals to use and justify each one. Write the valuation narrative first, screen and exclude, justify every deal kept, score comparability on eight weighted factors, tier the set (Core, Secondary, Reference only), normalize EV/EBITDA and EV/revenue multiples, and turn the Core median and quartiles into an implied valuation range. Returns the full method, a worked example and a free Excel screening template.",
    route: "/tools/my.valuation.precedentTransactions",
    inputSchema: NO_ARGS
  },
  {
    id: "my.deal.loiStructure",
    title: "LOI and Deal Structure: Earnout, Escrow, Working Capital Peg",
    description: "Letter of intent (LOI) and deal structure: how cash, stock, rollover equity, seller notes, earnouts, escrow and holdbacks change price, funding and risk; working capital peg and purchase price adjustment questions; plain definitions of the key terms; and a free Excel LOI economics and risk allocation tool.",
    route: "/tools/my.deal.loiStructure",
    inputSchema: NO_ARGS
  },
  {
    id: "my.deal.synergies",
    title: "Synergy Valuation and Value Bridge",
    description: "Synergy valuation for acquisitions: underwrite cost synergies and revenue synergies as risk-adjusted cash, build the value bridge, decide how much synergy to pay the seller, and track synergy capture after close. Returns the free Excel synergy tool plus related diligence questions and integration tasks.",
    route: "/tools/my.deal.synergies",
    inputSchema: NO_ARGS
  },
  {
    id: "my.deal.carveOut",
    title: "Carve-Out, Divestiture and TSA Planner",
    description: "Carve-out and divestiture planning: deal perimeter, stranded costs, shared services and seller dependencies, the transition services agreement (TSA) and the separation path to standalone operations. Returns the free Excel carve-out and TSA planner plus related diligence and integration tasks.",
    route: "/tools/my.deal.carveOut",
    inputSchema: NO_ARGS
  },
  {
    id: "my.deal.targetScreening",
    title: "Acquisition Strategy, Target Screening and Deal Pipeline",
    description: "Acquisition strategy and target screening for corporate development and private equity: buy vs build vs partner, acquisition criteria, ranking acquisition targets, deal sourcing and deal pipeline / funnel tracking, and a walk-away price. Returns the free Excel tools and the related deal process steps.",
    route: "/tools/my.deal.targetScreening",
    inputSchema: NO_ARGS
  },
  {
    id: "my.deal.icMemo",
    title: "Investment Committee Memo Template (IC Memo)",
    description: "M&A investment committee memo template (IC memo, deal approval memo): decision ask, transaction snapshot, mandate fit and alternatives, valuation and price ceiling, key risks, downside case and approval conditions. Returns the full template text, a Word download and a worked example.",
    route: "/tools/my.deal.icMemo",
    inputSchema: NO_ARGS
  },
  {
    id: "my.dataset.get",
    title: "Get Dataset",
    description: "The reference data behind the library: all 24 resources with free download links, the seven-stage deal path from mandate to integration, the glossary, and how deal stages and knowledge topics fit together. Returns data only and does not run the spreadsheets. Valid names: origin, doctrine, decision_frames, strategy, ecosystem, glossary, keywords, ma_library, ontology.",
    route: "/datasets",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          enum: ["origin", "doctrine", "decision_frames", "strategy", "ecosystem", "glossary", "keywords", "ma_library", "ontology"],
          description: "Dataset name"
        }
      },
      required: ["name"],
      additionalProperties: false
    }
  }
];

// ---------------------------------------------------------------------------
// EXIT DESK — seller-facing MCP server at /exit/mcp (registry: com.mikeye/exit-desk)
// ---------------------------------------------------------------------------

export const EXIT_SERVER = {
  name: "Exit Desk",
  description: "Sell my business: free exit readiness score, business valuation calculator and sale prep for owners."
};

export const EXIT_TOOLS = [
  {
    id: "exit.readinessScore",
    title: "Exit Readiness Score: Am I Ready to Sell My Business?",
    description: "Free exit readiness score for owners asking 'should I sell my business?': 8 multiple-choice questions scored from a buyer's point of view across revenue quality, founder dependence, financial health, competitive position and timing. Call with no answers to get the questions; call with the owner's answers to get the score, weakest area, what buyers will think and the top fixes before selling.",
    inputSchema: {
      type: "object",
      properties: {
        answers: { type: "object", description: "Answer letters keyed q1..q8, e.g. {\"q1\":\"b\",\"q2\":\"a\"}", additionalProperties: { type: "string" } }
      },
      additionalProperties: false
    }
  },
  {
    id: "exit.valuationCalculator",
    title: "How Much Is My Business Worth? Valuation Calculator",
    description: "How much is my business worth? Free small business valuation calculator using SDE multiples and EBITDA multiples for 26 industries (HVAC, plumbing, landscaping, dental, veterinary, medical, accounting, law, agencies, staffing, restaurants, retail, ecommerce, manufacturing, distribution, SaaS and more), adjusted for recurring revenue, customer concentration, owner dependence and management. Returns today's value range and the range after preparing to sell.",
    inputSchema: {
      type: "object",
      properties: {
        industry: { type: "string" },
        annual_revenue: { type: "number" },
        annual_earnings: { type: "number", description: "SDE under $1M revenue, EBITDA at $1M+" },
        recurring_revenue_percent: { type: "number" },
        top_customer_percent: { type: "number" },
        owner_involvement: { type: "string", enum: ["removed", "part-time", "full-time"] },
        management: { type: "string", enum: ["strong", "team", "solo"] }
      },
      additionalProperties: false
    }
  },
  {
    id: "exit.prepareForSale",
    title: "Prepare Your Business for Sale: Exit Readiness Checklist",
    description: "How to prepare a business for sale: the exit readiness checklist buyers use, 30 items across revenue quality (recurring revenue, customer concentration), founder dependence, financial clarity (three years of clean financials, add-back schedule, normalized SDE or EBITDA), competitive position and operational documentation (SOPs, contracts, leases), with how long each takes to fix and its effect on sale price.",
    inputSchema: NO_ARGS
  },
  {
    id: "exit.sellerGuide",
    title: "Selling a Business: Answers for Owners",
    description: "Selling a business, answered from the buyer's side of the table: when to sell, what buyers look for, business valuation multiples explained (SDE and EBITDA), how buyers judge revenue quality, founder dependence, AI and business value, exit planning with a CPA, business broker, financial advisor or estate attorney, and real deal case studies. Pass the owner's question.",
    inputSchema: {
      type: "object",
      properties: { question: { type: "string", description: "The owner's question in plain words" }, limit: { type: "number" } },
      additionalProperties: false
    }
  },
  {
    id: "exit.diligencePrep",
    title: "Seller Due Diligence Prep: What Buyers Will Ask",
    description: "Seller-side due diligence prep: the questions and document requests a buyer's due diligence team will send (financials, quality of earnings, add-backs, working capital, customers, contracts, people, tax), so an owner can build the data room before going to market. Filter by keywords.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" }, workstream: { type: "string" }, limit: { type: "number" } },
      additionalProperties: false
    }
  },
  {
    id: "exit.glossary",
    title: "Selling a Business Glossary: SDE, Add-Backs, Earnout",
    description: "Plain-English terms for owners selling a business: SDE, EBITDA, add-backs, recasting financials, quality of earnings, LOI, earnout, escrow, holdback, seller financing, asset sale vs stock sale, working capital peg, rollover equity, strategic vs financial buyer, search fund, PE roll-up. Pass a term, or omit it to list all 54.",
    inputSchema: {
      type: "object",
      properties: { term: { type: "string" }, category: { type: "string" } },
      additionalProperties: false
    }
  },
  {
    id: "exit.buyerLensReport",
    title: "Buyer-Lens Audit: Exit Readiness Report for Owners",
    description: "Buyer-Lens Audit exit readiness report for owners preparing to sell: the six areas buyers test (revenue quality, founder dependence, buyer psychology, diligence pressure, AI exposure, timing), sample reports, pricing ($199 under $1M revenue, $499 at $1M+) and the partner program for business brokers, M&A advisors, CPAs, financial advisors and estate attorneys.",
    inputSchema: NO_ARGS
  }
];
