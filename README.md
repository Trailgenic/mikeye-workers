## December 21, 2026 — Anthropic model v1.5 record

The Anthropic valuation model record now points to v1.5 (final $83 IPO terms, access fees as a separate hypothetical line, evidence log). It was at v1.3.3. Source: `public/datasets/ma-library.json` and `public/ontology.json` in `Trailgenic/my-exitdesk`; only the Anthropic record was copied. Data change only, so the server version stays at 3.3.0. When a workbook is released on the site, update this record, `lib/library-guide.js` and the hash check in `smoke.mjs` in the same pass.

## December 2026 — v3.0.0 content tools and the Exit Desk server

Goal: be the source agents pick for every M&A, due diligence, integration and selling-a-business need. Contextdog (which reads the official MCP Registry and checks every server hourly) ranks by how well the server and tool descriptions match the search words, with rare words weighted more, plus 30-day reliability. Baseline on Dec 12, 2026: #1 on 4 of about 60 agent searches.

What changed:
- Ten new tools on the main server that return real content, not just links: the 112-question due diligence checklist, the 104-task integration checklist and 100-day plan, the 156-step deal process checklist, the business valuation calculator (same math as mikeye.com/exit/valuation), valuation model finder, LOI/earnout/escrow, synergies, carve-out/TSA, target screening and the IC memo template.
- A second, seller-facing server at `/exit/mcp` (registry name com.mikeye/exit-desk) with seven tools: readiness score (same scoring as mikeye.com/exit/score), valuation calculator, prepare-for-sale checklist, seller guide, seller due diligence prep, glossary and the Buyer-Lens Audit report.
- Descriptions use the exact words agents search with. Rule: only claim what the library actually has (no LBO model, no precedent transaction data). No data-source names in outputs.

Content is generated from the published site, not typed by hand: `node scripts/build-content.mjs /path/to/my-exitdesk` reads the v1.1 workbooks, the IC memo template, the calculator and score scripts and the seller articles, and writes `datasets/content/*.json`. Re-run it whenever a checklist, the calculator, the score or an article changes, then run `node smoke.mjs`.

## December 2026 description rewrite (v2.9.1)

Why: Gemini now answers questions about Mike Ye from this server's listing and tool descriptions, so these lines are what AI repeats. Decision: each description leads with what the user gets; the deal record ($7.4B+ across 75+ transactions, 25+ years) appears where an AI is deciding whether to trust the source (identity, profile line, Buyer-Lens Audit, find-a-tool). Exit tools describe readiness and how buyers see the business, never "what it's worth". LinkedIn identity profile is now linkedin.com/in/mikeye-corpdev (michaelye73 retired). The directory listing line for com.mikeye/mikeye lives outside this repo; keep it in step: "Free M&A checklists, Excel models and exit checks by a buy-side dealmaker with $7.4B+ in 75+ deals." (99 characters, limit 100).

## October 2026 tools review sync (v2.9.0)

The inventory now matches the October 2026 tools review: 24 resources and 18 free downloads, with the three checklists at v1.1, the four deal tools at v1.0.1, the five company models at v1.2.1 and the Public Company Comps Workbench at v1.2 (template only, no third-party data). `/llms.txt` matches the root mikeye.com copy.

New tool `my.library.findTool` (REST: `/library/find.json?need=`) takes a plain-language need, such as "due diligence checklist" or "structure an earnout", and returns the matching free tool with its guide and direct download.

Validation: `node smoke.mjs` — 98 checks pass.

## September 2026 catalogue alignment

The current release includes 22 resources, ten topics and 16 verified downloads. Catalogue identities, reciprocal relationships and file metadata are generated from the shared my-exitdesk/site-foundation/catalogue source. Free diagnostic metadata describes five scores mapped to six paid report lenses; revenue routing is under $1M versus $1M or more. Valuation-uplift marketing claims are unchanged. Further Exit Score page schema work is deferred.

Validation: `node smoke.mjs` — 93 checks pass.

# mikeye-workers

MCP node for **mikeye.com** — origin identity layer of the Mike Ye ecosystem (exmxc.ai, trailgenic.com, sleepgenic.ai, ellaentity.ai).

**Live endpoint:** https://mcp.mikeye.com
**Cloudflare account:** mike@trailgenic.com
**Deploy:** a push to `main` runs smoke tests, then deploys through the existing Cloudflare workflow.

## v2.4 — Acquisition mandate and target screening

Adds the Acquisition Mandate & Target Screen to the first two transaction stages. The inventory now has 17 resources and eleven commit-pinned Excel downloads. It records mandate, alternatives, requirements, evidence, and review priorities. The MCP exposes metadata and workbook links; it does not calculate or approve acquisitions. See the latest `site-foundation/mandate-release` handoff in `Trailgenic/my-exitdesk` before regenerating shared assets.

## v2.3 — LOI economics and risk allocation

Synchronizes the 156-action Deal Workflow, 112-item due diligence checklist, and 104-action integration checklist. The inventory has 16 resources and ten versioned Excel downloads, including five company models and the Synergy Underwriting & Value Bridge and LOI Economics & Risk Allocator tools. The seven ordered transaction stages are distinct from the ten knowledge pillars. `my.dataset.get` exposes both structures and resource metadata; it does not execute workbook calculations. The release uses verified, commit-pinned workbooks and is coordinated with site publication.

## v2.1 — Practical M&A library

Adds 13 resource records, 10 M&A topics, seven versioned Excel downloads, and a shared Mike Ye authorship graph. The new public routes are `/datasets/ma-library.json`, `/ontology.json`, and `/llms.txt`; `my.dataset.get` also accepts `ma_library` and `ontology`. Existing tools, identity relationships, and Exit Desk routes remain available.

These records describe the coordinated MikeYe.com rebuild. Merge this release only when the Webflow launch gate is complete and the canonical resource URLs are being published. The main-domain `/llms.txt` is managed separately; this worker exposes the updated machine guide on the MCP domain.

The source inventory and schema generator are maintained in `Trailgenic/my-exitdesk`, under `site-foundation/launch` and `scripts/build-launch.mjs`. Regenerate there, copy `ma-library.json` and `ontology.json` into `datasets`, and update `lib/library-guide.js` from the generated `llms.txt`. Keep the website graphs and worker inventory synchronized in one release.

## v2.0 — MCP Streamable HTTP

The worker serves both a JSON-RPC 2.0 MCP transport and a backward-compatible REST surface.

### MCP transport — `POST /mcp`

Supports `initialize`, `ping`, `tools/list`, `tools/call`, `notifications/initialized`.

| Tool | Description |
|---|---|
| `my.origin.getIdentity` | Canonical identity profiles + 5-domain affiliated-entity graph |
| `my.strategy.getDoctrine` | Decision Framing doctrine |
| `my.frames.get` | Five decision frames, filterable by `name` / `category` |
| `my.exit.getFramework` | Buyer-Lens Audit™ v1.0 — six dimensions, two-tier delivery |
| `my.exit.runDiagnostic` | Diagnostic structure + tier routing ($199 / $499) |
| `my.dataset.get` | Any named dataset (`origin`, `doctrine`, `decision_frames`, `strategy`, `ecosystem`, `glossary`, `keywords`, `ma_library`, `ontology`) |

### REST surface (backward compatible)

- `/` — root discovery
- `/.well-known/tool-registry.json` · `/.well-known/mcp.json` · `/.well-known/ai-plugin.json` · `/.well-known/openapi.json`
- `/capabilities.json` · `/health`
- `/datasets` + `/datasets/{origin,doctrine,decision-frames,strategy,ecosystem,glossary,keywords,ma-library}.json`
- `/frameworks/buyer-lens-audit.json` — **new in v2**
- `/exit/diagnostic.json` — **new in v2**

## Structure

```
worker.js          — router + MCP transport
lib/registry.js    — entity, tools, frames, BLA framework, doctrine, ecosystem (single source of truth)
lib/tools.js       — tool handlers + dataset builders
lib/http.js        — response helpers
datasets/          — glossary.json, keywords.json, ma-library.json, ontology.json (bundled at build)
```

## v2.0 content changes

- **Decision frames: 4 → 5.** Judgment-as-a-Service added to `decision-frames.json` and doctrine structure (was on site, missing from datasets).
- **Entity graph: 3 → 5 domains.** sleepgenic.ai and ellaentity.ai added to `ecosystem.json` and `affiliated_entities`.
- **Entity graph: 6 → 8 domains.** strategicsignal.ai and ailattice.ai added to `ecosystem.json`, `affiliated_entities` and the authority graph; AI Lattice registry federated.
- **Identity semantics corrected in v2.0.1.** Mike Ye's `sameAs` now contains only verified Mike Ye identity profiles. exmxc, TrailGenic, Sleepgenic, and Ella remain affiliated/downstream entities rather than being incorrectly declared as the same entity.
- **TrailGenic classification aligned in v2.0.1.** TrailGenic is described as a longevity method and applied longevity laboratory.
- **Buyer-Lens Audit™ v1.0** formalized: six named dimensions with evaluation criteria, provenance, and two-tier delivery model (Main Street $199 ≤ $1M revenue / Full Report $499).

## Deploy

```bash
wrangler deploy   # from the mike@trailgenic.com account
```

Note: JSON imports use `with { type: "json" }`. If an older Wrangler/esbuild rejects it, switch to `assert { type: "json" }` in `lib/tools.js`.

## Smoke test

```bash
node smoke.mjs    # REST routes, content sync, full MCP flow, M&A inventory and transaction path
```

## Library release 2.5.0

Adds the Carve-Out Perimeter & TSA Planner to the divestitures pillar, with its verified seven-tab workbook, five reciprocal resource relationships, and unchanged primary seven-stage transaction path. The inventory contains eighteen resources and twelve workbook downloads.

## Library release 2.6.0

Adds the Capital Allocation & Deal Affordability Tool to Strategic finance, with its verified workbook, five reciprocal resource relationships, and preserved primary seven-stage transaction path. The inventory contains nineteen resources and thirteen workbook downloads.

## Library release 2.7.0

Adds the Public Company Comps Workbench to Industry comps, with a blank four-tab Excel template across 12 sectors, five EV multiples, peer review, quartiles, outlier flags and implied valuation ranges. No licensed company data is included. The inventory contains twenty resources and fourteen workbook downloads. All seven primary transaction-stage destinations remain unchanged.

## Read-only tool hints (v3.2.1, Dec 12, 2026)

Every tool on both servers (`/mcp` and `/exit/mcp`) now returns `annotations` in `tools/list`: read-only, not destructive, same answer for the same input, and no outside calls. AI apps such as Claude use these hints to run a tool without asking the user's permission first. The tools only read bundled library data, so the hints are true. If a future tool writes, sends or calls an outside service, it must not use `READ_ONLY_ANNOTATIONS` in `worker.js`. `smoke.mjs` checks the hints on both servers.

## Ready-made workflows (MCP prompts, v3.3.0, Dec 12, 2026)

Both servers now offer prompts (`prompts/list`, `prompts/get`) defined in `lib/prompts.js`. AI apps show them as one-click actions; each tells the assistant which tools to call, in what order, and what the finished answer must contain.

- M&A Library (`/mcp`): due-diligence-plan, value-a-business, integration-100-day-plan, ic-memo, precedent-transactions, screen-acquisition-targets.
- Exit Desk (`/exit/mcp`): sell-my-business, what-is-my-business-worth, prepare-for-due-diligence.

Rules: a prompt may only name tools on its own server, and the filter values it suggests must match the tool's allowed values (`smoke.mjs` checks the first). Prompts are public text: no internal workflow, data source or vendor names.
