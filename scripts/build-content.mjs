// Builds the content datasets the MCP tools return, from the published
// mikeye.com sources in the my-exitdesk repo.
//
//   node scripts/build-content.mjs /path/to/my-exitdesk
//
// Reads: the v1.1 checklist workbooks (via scripts/read-xlsx.py), the IC memo
// template, the free readiness check and valuation calculator scripts, and
// page titles and summaries from public/_site. Writes datasets/content/*.json.
// Re-run whenever a checklist, the calculator or the seller articles change.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const SRC = process.argv[2];
if (!SRC || !existsSync(join(SRC, "public"))) {
  console.error("usage: node scripts/build-content.mjs /path/to/my-exitdesk");
  process.exit(1);
}
const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "datasets", "content");
mkdirSync(OUT, { recursive: true });
const PUB = join(SRC, "public");
const RES = join(PUB, "resources");
const write = (name, data) => writeFileSync(join(OUT, name), JSON.stringify(data, null, 1) + "\n");

// --- Checklists -------------------------------------------------------------
const readSheet = (file, sheet) =>
  JSON.parse(execFileSync("python3", ["-I", join(HERE, "read-xlsx.py"), join(RES, file), sheet], { maxBuffer: 1 << 26 }).toString());

const SITE = "https://www.mikeye.com";
const pick = (row, map) => Object.fromEntries(Object.entries(map).map(([k, src]) => [k, row[src] ?? null]).filter(([, v]) => v !== null && v !== ""));

const dd = readSheet("MikeYe-MA-Due-Diligence-Checklist-v1.1.xlsx", "Checklist").map((r) =>
  pick(r, { id: "ID", phase: "Phase", workstream: "Workstream", topic: "Subtopic", question: "Diligence question / action", evidence: "Evidence requested", why_buyer_cares: "Why buyer cares", workflow_test: "Workflow test", transferability_test: "Transferability test", decision_impact: "Decision impact", priority: "Priority" })
);
write("diligence-checklist.json", {
  name: "M&A Due Diligence Checklist",
  version: "1.1",
  guide_url: `${SITE}/ma-resources/before-you-buy-follow-the-work`,
  download_url: "https://my-exitdesk.vercel.app/resources/MikeYe-MA-Due-Diligence-Checklist-v1.1.xlsx",
  items: dd
});

const integ = readSheet("MikeYe-Post-Deal-Integration-Checklist-v1.1.xlsx", "Integration Plan").map((r) =>
  pick(r, { id: "ID", phase: "Phase", workstream: "Workstream", objective: "Objective", task: "Task", deliverable: "Ready evidence / deliverable", dependency: "Dependency", risk: "Risk", revenue_impact: "Revenue impact", workflow_disposition: "Workflow disposition" })
);
write("integration-checklist.json", {
  name: "Post-Merger Integration Checklist",
  version: "1.1",
  guide_url: `${SITE}/ma-resources/after-the-deal-keep-the-business-working`,
  download_url: "https://my-exitdesk.vercel.app/resources/MikeYe-Post-Deal-Integration-Checklist-v1.1.xlsx",
  items: integ
});

const flow = readSheet("MikeYe-MA-Deal-Workflow-Checklist-v1.1.xlsx", "Deal Workflow").map((r) =>
  pick(r, { id: "ID", phase: "Phase", gate: "Decision gate", workstream: "Workstream", action: "Action", output: "Ready evidence / output", why_it_matters: "Why it matters", if_unresolved: "If unresolved", priority: "Priority", related_tool: "Related MikeYe.com tool" })
);
write("deal-workflow.json", {
  name: "M&A Deal Workflow Checklist",
  version: "1.1",
  guide_url: `${SITE}/ma-resources/ma-deal-workflow-checklist`,
  download_url: "https://my-exitdesk.vercel.app/resources/MikeYe-MA-Deal-Workflow-Checklist-v1.1.xlsx",
  items: flow
});

// --- IC memo template -------------------------------------------------------
write("ic-memo-template.json", {
  name: "M&A Investment Committee Memo Template",
  version: "1.0",
  guide_url: `${SITE}/ma-resources/ma-investment-committee-memo`,
  word_download_url: "https://my-exitdesk.vercel.app/resources/MikeYe-MA-Investment-Committee-Memo-Template-v1.0.docx",
  worked_example_url: "https://my-exitdesk.vercel.app/resources/MikeYe-NVIDIA-Hugging-Face-IC-Memo-Worked-Example-v1.0.md",
  markdown: readFileSync(join(RES, "MikeYe-MA-Investment-Committee-Memo-Template-v1.0.md"), "utf8")
});

// --- Valuation calculator ---------------------------------------------------
const calcSrc = readFileSync(join(PUB, "exit-valuation-content.js"), "utf8");
const calcCore = calcSrc.slice(calcSrc.indexOf("const TIER_START"), calcSrc.indexOf("function formatCurrency"));
const calcCtx = {};
vm.runInNewContext(calcCore + "\n;this.industryMultiples = industryMultiples;", calcCtx);
write("valuation-multiples.json", {
  name: "Exit Desk business valuation calculator inputs",
  version: "1.1",
  calculator_url: `${SITE}/exit/valuation`,
  tier_rule: "SDE multiple under $1M revenue; EBITDA multiple at $3M+; blended between $1M and $3M.",
  industries: calcCtx.industryMultiples
});

// --- Free readiness check narratives ----------------------------------------
const scoreSrc = readFileSync(join(PUB, "exit-score-native-v2.js"), "utf8");
const dataStart = scoreSrc.indexOf("var RQ_A =");
const dataEnd = scoreSrc.indexOf("(function() {", dataStart);
const scoreCtx = {};
vm.runInNewContext(scoreSrc.slice(dataStart, dataEnd) + "\n;this.full=dimensionBlocksFull;this.lite=dimensionBlocksLite;this.industry=industryBlocks;", scoreCtx);
write("readiness-narratives.json", { full: scoreCtx.full, lite: scoreCtx.lite, revenue_band_framing: scoreCtx.industry });

// --- Seller guide (articles and pages) ---------------------------------------
const siteDir = join(PUB, "_site");
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#39;|&#x27;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&mdash;/g, "-").replace(/&nbsp;/g, " ");
const page = (path) => {
  const html = readFileSync(join(siteDir, path, "index.html"), "utf8");
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [, ""])[1]).replace(/ \| Mike Ye$/, "").replace(/ \| Exit Desk$/, "").trim();
  const desc = decode((html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/) || [, ""])[1]);
  return { title, summary: desc, url: `${SITE}/${path}` };
};
const GUIDE = [
  ["exit/articles/when-to-sell-your-business", ["when to sell", "timing", "selling a business", "exit planning"]],
  ["exit/articles/what-buyers-actually-look-for", ["what buyers look for", "buyer", "selling a business", "prepare business for sale"]],
  ["exit/articles/exit-readiness-checklist", ["exit readiness", "checklist", "prepare business for sale", "pre-sale"]],
  ["exit/articles/business-valuation-multiples-explained", ["valuation multiples", "business valuation", "SDE multiple", "EBITDA multiple", "what is my business worth"]],
  ["exit/articles/how-buyers-evaluate-revenue-quality", ["revenue quality", "recurring revenue", "customer concentration"]],
  ["exit/articles/founder-dependence-kills-deals", ["founder dependence", "owner dependency", "key person risk", "transferability"]],
  ["exit/articles/ai-impact-on-business-valuation", ["AI", "business valuation", "AI exposure"]],
  ["exit/articles/what-cpas-miss-about-exit-planning", ["CPA", "exit planning", "tax", "add-backs"]],
  ["exit/articles/long-beach-surgical-case-study", ["case study", "healthcare", "acquisition", "value creation"]],
  ["exit/articles/sourcing-journal-case-study", ["case study", "founder", "sold from strength", "media"]],
  ["exit/articles/buzzangle-case-study", ["case study", "strategic investment", "music data"]],
  ["exit/articles/nyt-letterboxd-330m-acquisition", ["deal analysis", "media acquisition", "profit multiple"]],
  ["exit/articles/puck-redbird-250m-valuation", ["deal analysis", "media valuation"]],
  ["exit/articles/spacex-tesla-merger-talks-ended", ["merger", "exchange ratio", "merger model"]],
  ["exit/score", ["exit readiness score", "free assessment", "sell my business"]],
  ["exit/valuation", ["business valuation calculator", "what is my business worth", "SDE", "EBITDA"]],
  ["exit/sample", ["sample report", "buyer-lens audit"]],
  ["exit-readiness-for-business-brokers", ["business broker", "M&A advisor", "pre-market"]],
  ["exit-planning-resources-for-cpas", ["CPA", "exit planning", "normalize earnings"]],
  ["exit-readiness-for-financial-advisors", ["financial advisor", "wealth manager", "liquidity"]],
  ["exit-planning-for-estate-attorneys", ["estate planning", "attorney", "succession"]],
  ["exit/partners", ["partner program", "referral"]]
].map(([path, topics]) => ({ ...page(path), topics }));
write("seller-guide.json", { name: "Exit Desk seller guide", items: GUIDE });

// Exit readiness checklist: the five dimensions from the article.
const art = readFileSync(join(siteDir, "exit/articles/exit-readiness-checklist/index.html"), "utf8");
const body = decode(art.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<\/(p|h\d|li)>/g, "\n").replace(/<[^>]+>/g, ""))
  .split("\n").map((l) => l.trim()).filter(Boolean);
const dims = [];
for (let i = 0; i < body.length; i++) {
  if (/^0[1-5]$/.test(body[i])) {
    const dim = { dimension: body[i + 1], items: [] };
    let j = i + 2;
    while (j < body.length && !body[j].startsWith("Timeline to improve")) dim.items.push(body[j++]);
    const t = body[j] || "";
    dim.timeline = (t.match(/Timeline to improve: ([^·]+)/) || [, ""])[1].trim();
    dim.valuation_impact = (t.match(/Valuation impact: (.+)$/) || [, ""])[1].trim();
    dims.push(dim);
    i = j;
  }
}
if (dims.length !== 5) throw new Error(`exit readiness checklist: expected 5 dimensions, got ${dims.length}`);
write("exit-readiness-checklist.json", {
  name: "Exit Readiness Checklist for Small Business Owners",
  url: `${SITE}/exit/articles/exit-readiness-checklist`,
  how_to_use: "Mark which items you can check today. The unchecked items are the pre-market action plan. Founder dependence and revenue quality move price most; financial clarity and documentation decide how fast and clean diligence runs.",
  dimensions: dims
});

console.log(`built: ${dd.length} diligence items, ${integ.length} integration tasks, ${flow.length} workflow actions, ${Object.keys(calcCtx.industryMultiples).length} industries, ${GUIDE.length} guide pages, ${dims.length} readiness dimensions`);
