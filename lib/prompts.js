// Ready-made workflows (MCP prompts) for the M&A Library (/mcp) and Exit Desk (/exit/mcp).
// AI apps show these as one-click actions. Each one tells the assistant which tools to call,
// in what order, and what a finished answer looks like. Keep the steps to tools that exist
// on the same server: smoke.mjs fails if a prompt names a tool its server does not have.

const arg = (name, description, required = false) => ({ name, description, required });

const line = (label, value) => (value ? `${label}: ${value}\n` : "");

export const LIBRARY_PROMPTS = [
  {
    name: "due-diligence-plan",
    title: "Run due diligence on a target",
    description: "Build a buy-side due diligence plan for one acquisition target: priority workstreams, the document request list, red flags to test and who owns each item.",
    arguments: [
      arg("target", "Company being acquired (name or short description)", true),
      arg("industry", "Target's industry"),
      arg("deal_size", "Approximate purchase price or enterprise value"),
      arg("concerns", "Anything already worrying the deal team")
    ],
    tools: ["my.diligence.checklist", "my.deal.processChecklist", "my.glossary.lookup"],
    build: (a) => `Build a buy-side due diligence plan.

${line("Target", a.target)}${line("Industry", a.industry)}${line("Deal size", a.deal_size)}${line("Known concerns", a.concerns)}
Steps:
1. Call my.diligence.checklist with priority "Critical" to get the must-do items, then call it again with the workstreams that matter most for this target (for example Financial Quality; Cash, Debt & Working Capital; Customers & Revenue; Legal & Contracts; Tax; Technology).
2. Call my.deal.processChecklist with phase "Confirmatory Diligence" to place diligence in the deal timeline.
3. Use my.glossary.lookup for any term the reader may not know.

Answer with:
- The 5 to 8 questions that decide whether this deal happens, each tied to a workstream.
- A document request list grouped by workstream.
- Red flags to test, and what finding each one would do to price or structure.
- An owner and a week for each workstream.
Keep it specific to this target. Say plainly where you are assuming facts you were not given.`
  },
  {
    name: "value-a-business",
    title: "Value a business",
    description: "Estimate what a private business is worth from revenue and earnings, explain the multiple, and list what would move the price up or down.",
    arguments: [
      arg("industry", "Industry, e.g. software, HVAC, dental practice", true),
      arg("annual_revenue", "Annual revenue in dollars", true),
      arg("annual_earnings", "Annual EBITDA or owner earnings (SDE) in dollars", true),
      arg("recurring_revenue_percent", "Share of revenue that recurs, 0 to 100"),
      arg("top_customer_percent", "Share of revenue from the largest customer, 0 to 100")
    ],
    tools: ["my.valuation.businessCalculator", "my.valuation.models", "my.valuation.precedentTransactions"],
    build: (a) => `Estimate what this business is worth and explain the number.

${line("Industry", a.industry)}${line("Annual revenue", a.annual_revenue)}${line("Annual earnings", a.annual_earnings)}${line("Recurring revenue %", a.recurring_revenue_percent)}${line("Largest customer %", a.top_customer_percent)}
Steps:
1. Call my.valuation.businessCalculator with these figures. Use the numbers it returns; do not invent multiples.
2. Call my.valuation.precedentTransactions for how to support the range with comparable deals, and my.valuation.models to point to the right Excel model for deeper work.

Answer with:
- A low, mid and high value, the multiple behind each, and which earnings figure it applies to.
- The three things that most move this business up or down the range, in buyer terms.
- What a buyer will ask to see before believing the number.
- The model to download for a full build.`
  },
  {
    name: "integration-100-day-plan",
    title: "Plan the first 100 days after closing",
    description: "Turn a signed deal into a post-merger integration plan: Day 1 musts, the first 30 days, the 100-day plan and the synergies to track.",
    arguments: [
      arg("deal", "Buyer and target, or a short description of the deal", true),
      arg("integration_level", "Full absorption, partial, or stand-alone"),
      arg("synergy_target", "Synergies promised in the deal case, if any")
    ],
    tools: ["my.integration.checklist", "my.deal.synergies"],
    build: (a) => `Build a post-merger integration plan.

${line("Deal", a.deal)}${line("Integration level", a.integration_level)}${line("Synergy target", a.synergy_target)}
Steps:
1. Call my.integration.checklist with phase "Day 1" for the must-haves, then with phases "Days 2-30", "Days 31-60" and "Days 61-100".
2. Call my.deal.synergies to set up the synergy tracking: cost versus revenue synergies, timing, one-time costs to achieve.

Answer with:
- Day 1: the short list that must work when the deal closes (pay, customers, systems access, communications).
- Days 1 to 30 and days 31 to 100, by workstream, each with an owner.
- A synergy tracker: each synergy, its size, the month it should show up and the early warning that it is slipping.
- The three integration risks most likely to destroy value in this deal.`
  },
  {
    name: "ic-memo",
    title: "Draft an investment committee memo",
    description: "Draft an investment committee memo for an acquisition: thesis, valuation, structure, synergies, risks and the decision being asked for.",
    arguments: [
      arg("deal", "Target and buyer, or a short deal description", true),
      arg("price", "Proposed price or valuation range"),
      arg("thesis", "Why this deal, in a sentence or two")
    ],
    tools: ["my.deal.icMemo", "my.deal.loiStructure", "my.deal.synergies"],
    build: (a) => `Draft an investment committee memo.

${line("Deal", a.deal)}${line("Proposed price", a.price)}${line("Thesis", a.thesis)}
Steps:
1. Call my.deal.icMemo for the memo structure and use its sections in order.
2. Call my.deal.loiStructure for the structure terms (cash, earnout, rollover, escrow, working capital) and my.deal.synergies for the synergy case.

Answer with the memo itself: the decision asked for in the first line, the thesis, valuation and returns, structure, synergies with timing, the top risks with what mitigates each, and what would make the committee say no. Mark every number you assumed.`
  },
  {
    name: "precedent-transactions",
    title: "Pick and justify precedent transactions",
    description: "Choose the precedent (comparable) transactions for a valuation and justify why each deal supports the valuation story.",
    arguments: [
      arg("company", "Company being valued", true),
      arg("narrative", "The valuation story the deals must support", true),
      arg("candidate_deals", "Deals you are considering, if any")
    ],
    tools: ["my.valuation.precedentTransactions", "my.valuation.models"],
    build: (a) => `Select and justify precedent transactions.

${line("Company", a.company)}${line("Valuation story", a.narrative)}${line("Candidate deals", a.candidate_deals)}
Steps:
1. Call my.valuation.precedentTransactions for the method: start from the story, score each candidate on the weighted factors, and sort deals into core, secondary and reference.
2. Call my.valuation.models with need "precedent transactions" for the Excel screen.

Answer with:
- The story in one sentence.
- Each deal you keep, its tier, and one or two sentences on why it supports the story. A deal without a written justification does not go in the core set.
- Deals you dropped and why.
- The implied range from the core set, and what would break the story.`
  },
  {
    name: "screen-acquisition-targets",
    title: "Screen acquisition targets",
    description: "Set up an acquisition target screen: criteria, scoring, the deal pipeline stages and what moves a target to outreach.",
    arguments: [
      arg("strategy", "What the acquirer is trying to add (capability, market, customers, scale)", true),
      arg("size_range", "Target size range by revenue or EBITDA"),
      arg("geography", "Where targets should be")
    ],
    tools: ["my.deal.targetScreening", "my.deal.processChecklist"],
    build: (a) => `Set up an acquisition target screen.

${line("Strategy", a.strategy)}${line("Size range", a.size_range)}${line("Geography", a.geography)}
Steps:
1. Call my.deal.targetScreening for the screening criteria, weights and pipeline stages.
2. Call my.deal.processChecklist for what happens once a target passes the screen.

Answer with: the must-have and nice-to-have criteria for this strategy, a weighted scorecard, the pipeline stages with the test to move a target forward, and the first three questions to ask an owner.`
  }
];

export const EXIT_PROMPTS = [
  {
    name: "sell-my-business",
    title: "Get my business ready to sell",
    description: "For an owner thinking about selling: score exit readiness, estimate value, and build the plan to raise the price before going to market.",
    arguments: [
      arg("industry", "Your industry", true),
      arg("annual_revenue", "Annual revenue in dollars", true),
      arg("annual_earnings", "Annual profit or owner earnings in dollars", true),
      arg("timeline", "When you would like to sell")
    ],
    tools: ["exit.readinessScore", "exit.valuationCalculator", "exit.prepareForSale"],
    build: (a) => `Help a business owner get ready to sell.

${line("Industry", a.industry)}${line("Annual revenue", a.annual_revenue)}${line("Annual earnings", a.annual_earnings)}${line("Timeline", a.timeline)}
Steps:
1. Call exit.readinessScore. If it needs answers you do not have, ask the owner those questions first, in plain words.
2. Call exit.valuationCalculator with the figures above.
3. Call exit.prepareForSale for the preparation plan.

Answer in plain words for an owner, not a banker:
- The readiness score and the two or three gaps that cost the most.
- A value range today, and what it could be after fixing those gaps.
- A month-by-month plan to the sale date.
- What a buyer will look at first.`
  },
  {
    name: "what-is-my-business-worth",
    title: "What is my business worth?",
    description: "A quick value range for a small or mid-sized business from revenue and earnings, with what pushes it higher or lower.",
    arguments: [
      arg("industry", "Your industry", true),
      arg("annual_revenue", "Annual revenue in dollars", true),
      arg("annual_earnings", "Annual profit or owner earnings in dollars", true)
    ],
    tools: ["exit.valuationCalculator", "exit.glossary"],
    build: (a) => `Estimate what this business is worth.

${line("Industry", a.industry)}${line("Annual revenue", a.annual_revenue)}${line("Annual earnings", a.annual_earnings)}
Steps:
1. Call exit.valuationCalculator with these figures. Use its numbers; do not invent multiples.
2. Use exit.glossary to explain any term such as SDE, EBITDA or add-backs.

Answer with a low, mid and high value, the multiple behind it, and the three things that would most raise the price.`
  },
  {
    name: "prepare-for-due-diligence",
    title: "Prepare for a buyer's due diligence",
    description: "For a seller with a buyer at the table: what the buyer will ask for, how to organize it, and the issues to fix or disclose first.",
    arguments: [
      arg("industry", "Your industry", true),
      arg("stage", "Where the sale is, e.g. LOI signed, talking to buyers")
    ],
    tools: ["exit.diligencePrep", "exit.sellerGuide"],
    build: (a) => `Prepare a seller for buyer due diligence.

${line("Industry", a.industry)}${line("Stage", a.stage)}
Steps:
1. Call exit.diligencePrep for the request list a buyer will send, by area.
2. Call exit.sellerGuide for the questions sellers most often get wrong at this stage.

Answer with: a data room checklist by area, the issues to fix or disclose before the buyer finds them, and what usually causes a buyer to cut the price or walk.`
  }
];

export function promptList(prompts) {
  return prompts.map(({ name, title, description, arguments: args }) => ({ name, title, description, arguments: args }));
}

export function getPrompt(prompts, name, args = {}) {
  const prompt = prompts.find((p) => p.name === name);
  if (!prompt) return { error: `Unknown prompt: ${name}` };
  const missing = prompt.arguments.filter((a) => a.required && !String(args?.[a.name] ?? "").trim()).map((a) => a.name);
  if (missing.length) return { error: `Missing required argument(s): ${missing.join(", ")}` };
  const clean = Object.fromEntries(Object.entries(args || {}).map(([k, v]) => [k, String(v).trim().slice(0, 500)]));
  return {
    description: prompt.description,
    messages: [{ role: "user", content: { type: "text", text: prompt.build(clean) } }]
  };
}
