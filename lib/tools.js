import libraryData from "../datasets/ma-library.json" with { type: "json" };
import ontologyData from "../datasets/ontology.json" with { type: "json" };
import {
  BUILD,
  BUYER_LENS_AUDIT,
  DECISION_FRAMES,
  DOCTRINE,
  ECOSYSTEM,
  ENTITY,
  AFFILIATED_ENTITIES,
  SITE_ORIGIN
} from "./registry.js";
import glossaryData from "../datasets/glossary.json" with { type: "json" };
import { findTool } from "./find-tool.js";
import keywordsData from "../datasets/keywords.json" with { type: "json" };
import {
  dueDiligenceChecklist,
  integrationChecklist,
  dealProcessChecklist,
  businessValuation,
  valuationModels,
  loiDealStructure,
  synergyValuation,
  carveOutTsa,
  targetScreening,
  icMemoTemplate,
  exitReadinessScore,
  exitReadinessChecklist,
  sellerGuide,
  precedentTransactions
} from "./content-tools.js";

const stamp = () => ({ last_updated: BUILD.released });
const entityHeader = () => ({
  dataset_version: "2.0",
  entity: { name: ENTITY.name, domain: ENTITY.domain, classification: ENTITY.classification }
});

export function originDataset() {
  return {
    ...entityHeader(),
    name: ENTITY.name,
    role: ENTITY.role,
    domains: [SITE_ORIGIN, ...AFFILIATED_ENTITIES.map((entity) => entity.domain)],
    sameAs: ENTITY.sameAs,
    classification: ENTITY.classification,
    description: ENTITY.description,
    affiliated_entities: AFFILIATED_ENTITIES,
    ...stamp()
  };
}

export function doctrineDataset() {
  return {
    ...entityHeader(),
    doctrine: DOCTRINE,
    properties: {
      category: "institutional decision doctrine",
      system_type: "decision framing",
      optimization_target: "coherence under uncertainty"
    },
    source_pages: [DOCTRINE.url],
    ecosystem_context: { affiliated_entities: AFFILIATED_ENTITIES },
    ...stamp()
  };
}

export function framesDataset(filters = {}) {
  const match = (value, needle) =>
    !needle || String(value).toLowerCase().includes(String(needle).toLowerCase());
  const items = DECISION_FRAMES.filter(
    (f) => match(f.name, filters.name) && match(f.category, filters.category)
  );
  return {
    ...entityHeader(),
    doctrine: DOCTRINE.name,
    count: items.length,
    items,
    source_pages: DECISION_FRAMES.map((f) => f.url),
    ...stamp()
  };
}

export function strategyDataset() {
  return {
    ...entityHeader(),
    doctrine: DOCTRINE.name,
    interfaces: [
      {
        name: "Strategy Desk",
        type: "AI Interface",
        url: `${SITE_ORIGIN}/intelligence`,
        purpose: "Provides structured strategic reasoning using the Decision Framing doctrine.",
        primary_tools: DECISION_FRAMES.map((f) => f.name),
        role: "Strategic analysis and decision framing for complex environments."
      },
      {
        name: "Exit Desk",
        type: "AI Interface",
        url: `${SITE_ORIGIN}/exit`,
        purpose: "Evaluates company readiness for acquisition using the Buyer-Lens Audit framework.",
        primary_tools: BUYER_LENS_AUDIT.dimensions.map((d) => d.name),
        framework: { name: BUYER_LENS_AUDIT.trademark, version: BUYER_LENS_AUDIT.version },
        role: "Pre-acquisition diagnostics and exit strategy preparation."
      }
    ],
    execution_endpoint: {
      name: "Exit Desk Diagnostic",
      url: `${SITE_ORIGIN}/exit/score`,
      function: "Runs a structured exit readiness diagnostic using buyer-lens evaluation."
    },
    ecosystem_context: { affiliated_entities: AFFILIATED_ENTITIES },
    ...stamp()
  };
}

export function ecosystemDataset() {
  return {
    ...entityHeader(),
    ...ECOSYSTEM,
    ...stamp()
  };
}

export function blaFramework() {
  return { ...BUYER_LENS_AUDIT, ...stamp() };
}

export function exitDiagnostic() {
  const scores = [
    { id: "revenue_quality", name: "Revenue Quality", report_lenses: ["revenue_quality"] },
    { id: "founder_dependence", name: "Founder Dependence", report_lenses: ["founder_dependence"] },
    { id: "financial_health", name: "Financial Health", report_lenses: ["revenue_quality", "diligence_pressure"] },
    { id: "competitive_position", name: "Competitive Position", report_lenses: ["buyer_psychology", "ai_exposure"] },
    { id: "timing_alignment", name: "Timing Alignment", report_lenses: ["timing"] }
  ];

  return {
    name: "Exit Readiness Assessment",
    framework: { name: BUYER_LENS_AUDIT.trademark, version: BUYER_LENS_AUDIT.version },
    format: BUYER_LENS_AUDIT.delivery.free_diagnostic.format,
    execution_url: BUYER_LENS_AUDIT.delivery.free_diagnostic.url,
    price_usd: 0,
    tier_routing: {
      logic: BUYER_LENS_AUDIT.delivery.tier_logic,
      tiers: BUYER_LENS_AUDIT.delivery.paid_tiers
    },
    dimension_model: {
      summary: "Eight owner answers produce five indicative scores. The paid report uses a 26-question intake and six broader buyer lenses.",
      self_reported: scores,
      total_dimensions: 5,
      report_dimensions: BUYER_LENS_AUDIT.dimensions.map(({ id, name }) => ({ id, name })),
      total_report_dimensions: 6,
      mapping_basis: "Each free score supplies context for the listed report lenses. The report uses additional intake information and framework analysis; the five scores and six lenses are separate structures. Competitive Position supplies context for Buyer Psychology and AI Exposure, rather than separately scoring either lens."
    },
    note: "The interactive diagnostic runs in the browser at execution_url. This MCP tool returns its structure and routing. AI generates the paid report from the submitted intake using Mike Ye's Buyer-Lens Audit framework.",
    ...stamp()
  };
}

const DATASET_BUILDERS = {
  ma_library: () => libraryData,
  ontology: () => ontologyData,
  origin: originDataset,
  doctrine: doctrineDataset,
  decision_frames: framesDataset,
  strategy: strategyDataset,
  ecosystem: ecosystemDataset,
  glossary: () => glossaryData,
  keywords: () => keywordsData
};

export function getDataset(name) {
  const builder = DATASET_BUILDERS[name];
  if (!builder) {
    return { error: "unknown dataset", valid_names: Object.keys(DATASET_BUILDERS) };
  }
  return builder();
}

export function glossaryLookup(args = {}) {
  const query = {
    term: args.term || undefined,
    category: args.category || undefined
  };
  const term = String(args.term || "").trim().toLowerCase();
  const category = String(args.category || "").trim();
  const matchesCategory = (entry) => !category || entry.category === category;
  const entriesInCategory = glossaryData.entries.filter(matchesCategory);

  if (!term) {
    const entries = entriesInCategory.map(({ name, url, category }) => ({ name, url, category }));
    return {
      query,
      match_count: entries.length,
      entries,
      hub_url: glossaryData.hub_url
    };
  }

  const exactMatches = entriesInCategory.filter(
    (entry) => entry.name.toLowerCase() === term || entry.slug.toLowerCase() === term
  );
  const partialMatches = entriesInCategory.filter(
    (entry) => entry.name.toLowerCase().includes(term) || entry.slug.toLowerCase().includes(term)
  );
  const matches = exactMatches.length ? exactMatches : partialMatches;
  const entries = matches.map((entry) => ({
    name: entry.name,
    slug: entry.slug,
    url: entry.url,
    category: entry.category,
    summary: entry.summary,
    full_definition_url: entry.url,
    note: "Definition and category shown here; the full seller-side implication and buyer-side perspective for this term are published at the url."
  }));

  const result = {
    query,
    match_count: entries.length,
    entries,
    hub_url: glossaryData.hub_url
  };

  if (!entries.length) {
    return {
      ...result,
      suggestion: "No exact match. Browse all terms at the hub_url or retry without a term to list everything."
    };
  }

  return result;
}

export const TOOL_HANDLERS = {
  "my.origin.getIdentity": async () => originDataset(),
  "my.strategy.getDoctrine": async () => doctrineDataset(),
  "my.frames.get": async (args = {}) => framesDataset(args),
  "my.exit.getFramework": async () => blaFramework(),
  "my.exit.runDiagnostic": async () => exitDiagnostic(),
  "my.glossary.lookup": async (args = {}) => glossaryLookup(args),
  "my.library.findTool": async (args = {}) => findTool(args),
  "my.dataset.get": async (args = {}) => getDataset(args.name),
  "my.diligence.checklist": async (args = {}) => dueDiligenceChecklist(args),
  "my.integration.checklist": async (args = {}) => integrationChecklist(args),
  "my.deal.processChecklist": async (args = {}) => dealProcessChecklist(args),
  "my.valuation.businessCalculator": async (args = {}) => businessValuation(args),
  "my.valuation.models": async (args = {}) => valuationModels(args),
  "my.deal.loiStructure": async () => loiDealStructure(),
  "my.deal.synergies": async () => synergyValuation(),
  "my.deal.carveOut": async () => carveOutTsa(),
  "my.deal.targetScreening": async () => targetScreening(),
  "my.deal.icMemo": async () => icMemoTemplate(),
  "my.valuation.precedentTransactions": async () => precedentTransactions()
};

// Seller-side questions buyers send first: financial, customers, contracts, people, tax.
const SELLER_PREP_WORKSTREAMS = ["Financial Quality", "Cash, Debt & Working Capital", "Customers & Revenue", "Legal & Contracts", "People, Culture & Management", "Tax", "Operations & Workflows"];

export const EXIT_TOOL_HANDLERS = {
  "exit.readinessScore": async (args = {}) => exitReadinessScore(args),
  "exit.valuationCalculator": async (args = {}) => businessValuation(args),
  "exit.prepareForSale": async () => exitReadinessChecklist(),
  "exit.sellerGuide": async (args = {}) => sellerGuide(args),
  "exit.diligencePrep": async (args = {}) => {
    if (args.query || args.workstream) return { audience: "Sellers preparing a data room", ...dueDiligenceChecklist({ ...args, limit: args.limit || 30 }) };
    const all = dueDiligenceChecklist({ limit: 160 });
    const items = all.items.filter((i) => SELLER_PREP_WORKSTREAMS.includes(i.workstream)).slice(0, Math.min(Number(args.limit) || 40, 160));
    return { ...all, audience: "Sellers preparing a data room", focus_workstreams: SELLER_PREP_WORKSTREAMS, matched_items: items.length, returned_items: items.length, items };
  },
  "exit.glossary": async (args = {}) => glossaryLookup(args),
  "exit.buyerLensReport": async () => ({
    ...blaFramework(),
    sample_reports: `${SITE_ORIGIN}/exit/sample`,
    partner_program: { url: `${SITE_ORIGIN}/exit/partners`, for: ["business brokers", "M&A advisors", "CPAs", "financial advisors", "estate-planning attorneys"] }
  })
};
