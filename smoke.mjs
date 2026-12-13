import worker from './worker.js';

const base = 'https://mcp.mikeye.com';
const get = (path) => worker.fetch(new Request(base + path));
const rpc = (body) => worker.fetch(new Request(base + '/mcp', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
}));

let pass = 0, fail = 0;
const check = (name, cond, extra='') => { cond ? pass++ : (fail++, console.log('FAIL:', name, extra)); };

// REST routes
for (const p of ['/', '/.well-known/tool-registry.json', '/.well-known/mcp.json', '/.well-known/ai-plugin.json', '/.well-known/openapi.json', '/capabilities.json', '/health', '/datasets', '/datasets/origin.json', '/datasets/doctrine.json', '/datasets/decision-frames.json', '/datasets/strategy.json', '/datasets/ecosystem.json', '/datasets/glossary.json', '/glossary/lookup.json?term=earnout', '/datasets/keywords.json', '/frameworks/buyer-lens-audit.json', '/exit/diagnostic.json']) {
  const r = await get(p);
  const ok = r.status === 200;
  let body = null;
  try { body = await r.json(); } catch {}
  check(`GET ${p}`, ok && body !== null, `status=${r.status}`);
}

// Content assertions
const frames = await (await get('/datasets/decision-frames.json')).json();
check('frames count == 5', frames.count === 5 && frames.items.length === 5, `got ${frames.count}`);
check('JaaS present', frames.items.some(f => f.name === 'Judgment-as-a-Service'));

const filtered = await (await get('/datasets/decision-frames.json?category=capital')).json();
check('frames filter', filtered.items.length === 1 && filtered.items[0].name === 'Scarcity vs Growth');

const eco = await (await get('/datasets/ecosystem.json')).json();
check('ecosystem 8 entities', eco.entities.length === 8);
check('ecosystem incl sleepgenic+ella', JSON.stringify(eco).includes('sleepgenic.ai') && JSON.stringify(eco).includes('ellaentity.ai'));

const bla = await (await get('/frameworks/buyer-lens-audit.json')).json();
check('BLA 6 dimensions', bla.dimensions.length === 6);
check('BLA tiers 199/499', bla.delivery.paid_tiers[0].price_usd === 199 && bla.delivery.paid_tiers[1].price_usd === 499);

const reg = await (await get('/.well-known/tool-registry.json')).json();
check('registry v2.0', reg.registry_version === '2.0');
check('registry 19 tools', reg.tools.length === 19, `got ${reg.tools.length}`);
check('registry transport', reg.discovery.mcp_transport.endpoint === 'https://mcp.mikeye.com/mcp');
check('registry 7 affiliates', reg.entity.affiliated_entities.length === 7);
check('registry sameAs uses Mike Ye identity profiles', reg.entity.sameAs.includes('https://www.linkedin.com/in/mikeye-corpdev/') && reg.entity.sameAs.includes('https://www.exmxc.ai/about-us/mike-ye'));
check('registry sameAs excludes affiliated entity domains', !reg.entity.sameAs.includes('https://exmxc.ai') && !reg.entity.sameAs.includes('https://trailgenic.com'));

const origin = await (await get('/datasets/origin.json')).json();
check('origin domains preserve 8-domain ecosystem', origin.domains.length === 8 && origin.domains.includes('https://strategicsignal.ai') && origin.domains.includes('https://ailattice.ai') && origin.domains.includes('https://sleepgenic.ai') && origin.domains.includes('https://cashflowroutes.com'));
check('origin sameAs uses identity profiles', origin.sameAs.includes('https://www.imdb.com/name/nm12653668/'));

const capabilities = await (await get('/capabilities.json')).json();
check('capabilities downstream graph uses affiliates', capabilities.authority_graph.downstream_entities.length === 7 && capabilities.authority_graph.downstream_entities.includes('https://ellaentity.ai'));

// Published M&A library and ontology
const library = await (await get('/datasets/ma-library.json')).json();
check('library contains 26 resources', library.resources.length === 26);
check('library contains 20 verified downloads', library.resources.filter(r => r.download).length === 20);
const publicComps = library.resources.find(r => r.id === 'public-company-comps-workbench');
check('Public comps is the v1.2 template with no third-party data', publicComps?.status === 'published' && publicComps.download.version === '1.2' && publicComps.download.sha256 === '4d42f3b5e89bc4eebbfa891cc3f831795e20e19f5c9bb64ad772374d6e557759' && publicComps.download.companyCount === undefined && !JSON.stringify(library).includes('Capital IQ'));
check('downloads have verified immutable URLs and hashes', library.resources.filter(r => r.download).every(r => r.download.downloadVerified && /^[a-f0-9]{64}$/.test(r.download.sha256) && (/^https:\/\/(my-exitdesk\.vercel\.app|www\.mikeye\.com)\/resources\/.+\.(xlsx|docx|md)$/.test(r.download.url) || /^https:\/\/raw\.githubusercontent\.com\/Trailgenic\/my-exitdesk\/[a-f0-9]{40}\/public\/resources\/[^/]+\.xlsx$/.test(r.download.url) || /^https:\/\/cdn\.prod\.website-files\.com\/[a-f0-9]{24}\/[a-f0-9]{24}_.+\.xlsx$/.test(r.download.url))));
const ontology = await (await get('/ontology.json')).json();
check('ontology topic IDs are unique', new Set(library.topics.map(t => t['@id'])).size === 10);
check('ontology has no placeholder identifiers', !JSON.stringify(ontology).includes('#undefined'));
check('library includes seven valuation and merger scenario models', library.resources.filter(r => r.type === 'Model').length === 7);
const anthropic = library.resources.find(r => r.id === 'anthropic-hybrid-valuation-model');
check('Anthropic publication copy has verified hash and version', anthropic?.version === '1.3.3' && anthropic.download.bytes === 311921 && anthropic.download.sha256 === '62eff02ba0fc41b5ace0416c31ad177a644d24ee7e240770d838c2f7b1354d8d' && anthropic.download.sheets.length === 24);
check('library includes the three comprehensive checklists', ['deal-workflow','workflow-diligence','integration-continuity'].every(id => library.resources.some(r => r.id === id && r.download)));
check('synergy reference is classified as a published tool', library.resources.some(r => r.id === 'synergy-value-bridge' && r.type === 'Tool' && r.topic === 'synergies' && r.status === 'published'));
const synergy = library.resources.find(r => r.id === 'synergy-value-bridge');
check('synergy workbook metadata is complete', synergy.download.version === '1.0.1' && synergy.download.bytes === 135392 && synergy.download.sha256 === 'a6a0906425c4736ef5c143f1d825cf1b5ddb044c0d5ae46c5468e3745d2080ab' && synergy.download.sheets.length === 6);
check('synergy relates to working checklists and LOI economics', synergy.relatedResources.length > 0 && synergy.relatedResources.every(id => library.resources.some(r => r.id === id && r.relatedResources.includes(synergy.id))));
const stages = ontology['@graph'].find(n => n['@id'] === 'https://www.mikeye.com/m-and-a#transaction-path');
check('transaction path has seven ordered stages', stages?.['@type'] === 'ItemList' && stages.itemListOrder === 'https://schema.org/ItemListOrderAscending' && stages.numberOfItems === 7 && stages.itemListElement.every((s, i) => s.position === i + 1));
check('ontology labels subject taxonomy as knowledge pillars', ontology['@graph'].some(n => n['@type'] === 'DefinedTermSet' && n.name === 'Mike Ye M&A knowledge pillars' && n.hasDefinedTerm.length === 10));
check('inventory and ontology preserve transaction order', library.transactionPath.stages.length === 7 && library.transactionPath.stages.every((s, i) => stages.itemListElement[i].item.name === s.name));

check('machine guide includes all new models', ['Gap','Salesforce','Ziff Davis','Surgery Partners','NVIDIA'].every(n => library.resources.some(r => r.name.includes(n))));
check('machine guide served as text', (await (await get('/llms.txt')).text()).includes('## Machine access'));

const libRpc = await (await rpc({jsonrpc:'2.0',id:20,method:'tools/call',params:{name:'my.dataset.get',arguments:{name:'ma_library'}}})).json();
check('MCP returns library', JSON.stringify(libRpc).includes('nvidia-valuation-model'));
check('MCP exposes synergy resource and transaction path', libRpc.result?.structuredContent?.resources?.some(r => r.id === 'synergy-value-bridge') && libRpc.result?.structuredContent?.transactionPath?.stages?.length === 7);

const loi = library.resources.find(r => r.id === 'loi-economics-risk-allocator');
check('LOI resource is published under deal structure', loi?.type === 'Tool' && loi.topic === 'deal-structure' && loi.status === 'published');
check('LOI workbook has complete file metadata', loi?.download?.bytes > 10000 && /^[a-f0-9]{64}$/.test(loi.download.sha256) && loi.download.sheets[0] === 'Dashboard');
check('LOI guide has reciprocal working-resource relationships', loi?.relatedResources?.length > 0 && loi.relatedResources.every(id => library.resources.some(r => r.id === id && r.relatedResources?.includes(loi.id))));
check('LOI and diligence stage points to economics workbook', library.transactionPath.stages[3].url === '/ma-resources/loi-economics-risk-allocator');
const mandate = library.resources.find(r => r.id === 'acquisition-mandate-target-screen');
check('Mandate resource is published under corporate development', mandate?.type === 'Tool' && mandate.topic === 'corporate-development' && mandate.status === 'published');
check('Mandate workbook has complete file metadata', mandate?.download?.bytes > 10000 && /^[a-f0-9]{64}$/.test(mandate.download.sha256) && mandate.download.sheets[0] === 'Dashboard');
check('Mandate relationships are reciprocal', mandate?.relatedResources?.length > 0 && mandate.relatedResources.every(id => library.resources.some(r => r.id === id && r.relatedResources?.includes(mandate.id))));
check('Mandate and target stages use their distinct tools', library.transactionPath.stages[0].url === '/ma-resources/acquisition-mandate-target-screen' && library.transactionPath.stages[1].url === '/ma-resources/acquisition-target-pipeline-deal-funnel');
check('Signing stage uses the IC memo', library.transactionPath.stages[4].url === '/ma-resources/ma-investment-committee-memo');


const carve = library.resources.find(r => r.id === 'carve-out-perimeter-tsa-planner');
check('Carve-out resource is published under divestitures', carve?.type === 'Tool' && carve.topic === 'divestitures' && carve.status === 'published');
check('Carve-out workbook metadata is complete', carve?.download?.bytes > 10000 && /^[a-f0-9]{64}$/.test(carve.download.sha256) && JSON.stringify(carve.download.sheets) === JSON.stringify(['Dashboard','Workflows','Perimeter','Dependencies','TSA','Costs','Guide']));
check('Carve-out relationships are reciprocal', carve?.relatedResources?.length > 0 && carve.relatedResources.every(id => library.resources.some(r => r.id === id && r.relatedResources?.includes(carve.id))));
check('Day 1 primary resource remains integration', library.transactionPath.stages[5].url === '/ma-resources/after-the-deal-keep-the-business-working');
check('MCP exposes carve-out planner', libRpc.result?.structuredContent?.resources?.some(r => r.id === carve.id));

const capital = library.resources.find(r => r.id === 'capital-allocation-deal-affordability');
check('Capital allocation is published under strategic finance', capital?.type === 'Tool' && capital.topic === 'strategic-finance' && capital.status === 'published');
check('Capital allocation workbook metadata is complete', capital?.download?.bytes > 10000 && /^[a-f0-9]{64}$/.test(capital.download.sha256) && JSON.stringify(capital.download.sheets) === JSON.stringify(['Dashboard','Controls','Deal cash flow','Financing','Capacity','Alternatives','Guide']));
check('Capital allocation relationships are reciprocal', capital?.relatedResources?.length > 0 && capital.relatedResources.every(id => library.resources.some(r => r.id === id && r.relatedResources?.includes(capital.id))));
check('MCP exposes capital allocation tool', libRpc.result?.structuredContent?.resources?.some(r => r.id === capital.id));

// MCP transport
const init = await (await rpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } })).json();
check('initialize', init.result?.serverInfo?.name === 'Mike Ye' && init.result?.protocolVersion === '2025-06-18');

const notif = await rpc({ jsonrpc: '2.0', method: 'notifications/initialized' });
check('notifications/initialized 202', notif.status === 202);

const ping = await (await rpc({ jsonrpc: '2.0', id: 2, method: 'ping' })).json();
check('ping', !!ping.result);

const list = await (await rpc({ jsonrpc: '2.0', id: 3, method: 'tools/list' })).json();
check('tools/list 19', list.result?.tools?.length === 19, `got ${list.result?.tools?.length}`);
check('every library tool marked read-only', list.result?.tools?.every((t) => t.annotations?.readOnlyHint === true && t.annotations?.openWorldHint === false));
check('tools have inputSchema', list.result.tools.every(t => t.inputSchema?.type === 'object'));

for (const [name, args] of [['my.origin.getIdentity', {}], ['my.strategy.getDoctrine', {}], ['my.frames.get', { category: 'timing' }], ['my.exit.getFramework', {}], ['my.exit.runDiagnostic', {}], ['my.dataset.get', { name: 'glossary' }]]) {
  const r = await (await rpc({ jsonrpc: '2.0', id: 9, method: 'tools/call', params: { name, arguments: args } })).json();
  check(`tools/call ${name}`, !!r.result?.structuredContent && !r.error, JSON.stringify(r.error || ''));
}

const callRes = await (await rpc({ jsonrpc: '2.0', id: 10, method: 'tools/call', params: { name: 'my.frames.get', arguments: { category: 'timing' } } })).json();
check('frames.get filter via MCP', callRes.result.structuredContent.items.length === 1 && callRes.result.structuredContent.items[0].name === 'Timing Asymmetry');

const glossaryTerm = await (await rpc({ jsonrpc: '2.0', id: 14, method: 'tools/call', params: { name: 'my.glossary.lookup', arguments: { term: 'ebitda' } } })).json();
check('glossary.lookup EBITDA via MCP', glossaryTerm.result?.structuredContent?.match_count >= 1 && glossaryTerm.result.structuredContent.entries.some((entry) => entry.url.includes('/glossary/')));

const glossaryIndex = await (await rpc({ jsonrpc: '2.0', id: 15, method: 'tools/call', params: { name: 'my.glossary.lookup', arguments: {} } })).json();
check('glossary.lookup index via MCP', glossaryIndex.result?.structuredContent?.entries?.length === 54, `got ${glossaryIndex.result?.structuredContent?.entries?.length}`);

const glossaryRest = await get('/glossary/lookup.json?term=earnout');
const glossaryRestBody = await glossaryRest.json();
check('GET /glossary/lookup.json term', glossaryRest.status === 200 && glossaryRestBody.match_count >= 1, `status=${glossaryRest.status} count=${glossaryRestBody.match_count}`);

const badTool = await (await rpc({ jsonrpc: '2.0', id: 11, method: 'tools/call', params: { name: 'nope' } })).json();
check('unknown tool -32602', badTool.error?.code === -32602);

const badMethod = await (await rpc({ jsonrpc: '2.0', id: 12, method: 'wat' })).json();
check('unknown method -32601', badMethod.error?.code === -32601);

const parseErr = await worker.fetch(new Request(base + '/mcp', { method: 'POST', body: '{bad' }));
check('parse error -32700', (await parseErr.json()).error?.code === -32700);

const getMcp = await worker.fetch(new Request(base + '/mcp', { method: 'GET' }));
check('GET /mcp 405', getMcp.status === 405);

const nf = await get('/nonexistent');
check('404 route', nf.status === 404);

const ds = await (await rpc({ jsonrpc: '2.0', id: 13, method: 'tools/call', params: { name: 'my.dataset.get', arguments: { name: 'bogus' } } })).json();
check('dataset.get bogus name returns error payload', ds.result.structuredContent.error === 'unknown dataset');

const diagnostic = await (await get('/exit/diagnostic.json')).json();
check('Diagnostic maps five scores to six report lenses', diagnostic.dimension_model.total_dimensions === 5 && diagnostic.dimension_model.total_report_dimensions === 6);
check('Revenue boundaries agree', diagnostic.tier_routing.tiers[0].qualifies.includes('under $1M') && diagnostic.tier_routing.tiers[1].qualifies.includes('$1M or more'));


// Find-the-right-tool lookup
const ftDd = await (await rpc({jsonrpc:'2.0',id:40,method:'tools/call',params:{name:'my.library.findTool',arguments:{need:'I need a due diligence checklist'}}})).json();
check('findTool: diligence need returns the diligence checklist first', ftDd.result?.structuredContent?.results?.[0]?.id === 'workflow-diligence' && /\.xlsx$/.test(ftDd.result.structuredContent.results[0].download.url));
const ftLoi = await (await get('/library/find.json?need=how%20should%20we%20structure%20an%20earnout')).json();
check('findTool REST: earnout need returns the LOI allocator', ftLoi.results?.[0]?.id === 'loi-economics-risk-allocator');
const ftList = await (await get('/library/find.json')).json();
check('findTool with no need lists common needs', ftList.needs?.length >= 12);
const ftComps = await (await get('/library/find.json?need=comparable%20company%20analysis%20template')).json();
check('findTool: comps need returns the comps workbench', ftComps.results?.[0]?.id === 'public-company-comps-workbench');

// v3.0 content tools
const call = async (path, name, args = {}) => (await (await worker.fetch(new Request(base + path, { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', id: 50, method: 'tools/call', params: { name, arguments: args } }) }))).json()).result?.structuredContent;
const ddAll = await call('/mcp', 'my.diligence.checklist', { limit: 160 });
check('diligence checklist returns all 112 items', ddAll?.total_items === 112 && ddAll.items.length === 112);
const ddQoe = await call('/mcp', 'my.diligence.checklist', { query: 'quality of earnings', limit: 5 });
check('diligence keyword search finds earnings quality', ddQoe?.items?.some((i) => /earnings/i.test(i.topic)));
const pmi = await call('/mcp', 'my.integration.checklist', { phase: 'Day 1', limit: 160 });
check('integration checklist Day 1 filter', pmi?.total_items === 104 && pmi.matched_items === 17);
const flowAll = await call('/mcp', 'my.deal.processChecklist', { limit: 160 });
check('deal process checklist 156 steps, 13 gates', flowAll?.total_items === 156 && flowAll.decision_gates.length === 13);
const val = await call('/mcp', 'my.valuation.businessCalculator', { industry: 'dental', annual_revenue: 2000000, annual_earnings: 400000, recurring_revenue_percent: 30, top_customer_percent: 8, owner_involvement: 'full-time', management: 'team' });
check('valuation calculator matches site math', val?.today?.value_low === 1417500 && val.today.value_high === 1968750 && val.earnings_basis === 'EBITDA');
const valList = await call('/mcp', 'my.valuation.businessCalculator', {});
check('valuation calculator lists 26 industries', valList?.industries?.length === 26);
const saas = await call('/mcp', 'my.valuation.models', { need: 'DCF for a SaaS company' });
check('valuation models: SaaS need returns Salesforce first', saas?.models?.[0]?.id === 'salesforce-valuation-model');
const merger = await call('/mcp', 'my.valuation.models', { need: 'merger model accretion dilution' });
check('valuation models: merger need returns merger model first', merger?.models?.[0]?.id === 'spacex-tesla-merger-model');
for (const n of ['my.deal.loiStructure', 'my.deal.synergies', 'my.deal.carveOut', 'my.deal.targetScreening']) {
  const r = await call('/mcp', n);
  check(`${n} returns tool and terms`, !!r?.tool?.download_url && r.key_terms.length > 0);
}
const ic = await call('/mcp', 'my.deal.icMemo');
check('IC memo returns full template text', ic?.markdown?.startsWith('# M&A Investment Committee Memo Template'));
const restDd = await (await get('/tools/my.diligence.checklist?query=working%20capital&limit=3')).json();
check('REST mirror for content tools', restDd.returned_items === 3);

// Exit Desk server
const exitList = await (await worker.fetch(new Request(base + '/exit/mcp', { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', id: 60, method: 'tools/list' }) }))).json();
check('exit server lists 7 tools', exitList.result?.tools?.length === 7);
check('every Exit Desk tool marked read-only', exitList.result?.tools?.every((t) => t.annotations?.readOnlyHint === true));
const exitInit = await (await worker.fetch(new Request(base + '/exit/mcp', { method: 'POST', body: JSON.stringify({ jsonrpc: '2.0', id: 61, method: 'initialize', params: {} }) }))).json();
check('exit server identifies as Exit Desk', exitInit.result?.serverInfo?.name === 'Exit Desk');
const qs = await call('/exit/mcp', 'exit.readinessScore');
check('readiness score returns 8 questions when unanswered', qs?.questions?.length === 8);
const sc = await call('/exit/mcp', 'exit.readinessScore', { answers: { q1: 'b', q2: 'b', q3: 'c', q4: 'b', q5: 'c', q6: 'b', q7: 'a', q8: 'b' } });
check('readiness score matches site math', sc?.score === 58 && sc.band_label === 'Material issues to address' && sc.weakest_dimension === 'Founder Dependence');
const lite = await call('/exit/mcp', 'exit.readinessScore', { answers: { q1: 'a', q2: 'a', q3: 'a', q4: 'a', q5: 'a', q6: 'a', q7: 'b', q8: 'a' } });
check('readiness score top answers score 100 with Main Street tier', lite?.score === 100 && /\$199/.test(lite.next_step.report));
const prep = await call('/exit/mcp', 'exit.prepareForSale');
check('prepare for sale returns 5 dimensions, 30 items', prep?.dimensions?.length === 5 && prep.dimensions.reduce((n, d) => n + d.items.length, 0) === 30);
const guide = await call('/exit/mcp', 'exit.sellerGuide', { question: 'when should I sell my business' });
check('seller guide answers timing question first', /Right Time to Sell/.test(guide?.answers?.[0]?.title || ''));
const dprep = await call('/exit/mcp', 'exit.diligencePrep');
check('seller diligence prep focuses on seller workstreams', dprep?.items?.length > 20 && dprep.items.every((i) => dprep.focus_workstreams.includes(i.workstream)));
const eg = await call('/exit/mcp', 'exit.glossary', { term: 'earnout' });
check('exit glossary lookup', eg?.match_count >= 1);
const ebr = await call('/exit/mcp', 'exit.buyerLensReport');
check('exit report includes partner program', ebr?.partner_program?.url?.endsWith('/exit/partners'));
const exitDisc = await (await get('/exit')).json();
check('exit discovery document', exitDisc.mcp_endpoint === 'https://mcp.mikeye.com/exit/mcp' && exitDisc.tools.length === 7);
check('no data-source names in content', !/BizBuySell|IBBA|Capital IQ/.test(JSON.stringify([val, valList, guide])));

const lbo = await call('/mcp', 'my.valuation.models', { need: 'LBO model' });
check('valuation models: LBO need returns the LBO model first', lbo?.models?.[0]?.id === 'lbo-model-sponsor-returns');
const lboFind = await (await get('/library/find.json?need=leveraged%20buyout%20model')).json();
check('findTool: leveraged buyout returns the LBO model', lboFind.results?.[0]?.id === 'lbo-model-sponsor-returns');
const prec = await call('/mcp', 'my.valuation.precedentTransactions');
check('precedent transactions tool returns method, 8 factors and downloads', prec?.steps?.length === 8 && prec.scoring_factors.length === 8 && Math.abs(prec.scoring_factors.reduce((a, f) => a + f.weight, 0) - 1) < 1e-9 && /Screen-v1\.0\.xlsx$/.test(prec.downloads.excel_screen));
const precFind = await (await get('/library/find.json?need=precedent%20transactions')).json();
check('findTool: precedent transactions returns the playbook', precFind.results?.[0]?.id === 'precedent-transactions-playbook');

// Ready-made workflows (MCP prompts)
const { LIBRARY_PROMPTS, EXIT_PROMPTS } = await import('./lib/prompts.js');
const { TOOLS: ALL_LIB_TOOLS, EXIT_TOOLS: ALL_EXIT_TOOLS } = await import('./lib/registry.js');
const rpcAt = async (path, body) => (await worker.fetch(new Request(base + path, { method: 'POST', body: JSON.stringify(body) }))).json();
for (const [path, prompts, tools, n] of [['/mcp', LIBRARY_PROMPTS, ALL_LIB_TOOLS, 6], ['/exit/mcp', EXIT_PROMPTS, ALL_EXIT_TOOLS, 3]]) {
  const init = await rpcAt(path, { jsonrpc: '2.0', id: 70, method: 'initialize', params: {} });
  check(`${path} advertises prompts`, !!init.result?.capabilities?.prompts);
  const pl = await rpcAt(path, { jsonrpc: '2.0', id: 71, method: 'prompts/list' });
  check(`${path} lists ${n} prompts`, pl.result?.prompts?.length === n, `got ${pl.result?.prompts?.length}`);
  const ids = new Set(tools.map((t) => t.id));
  for (const p of prompts) {
    check(`prompt ${p.name} names only tools on its server`, p.tools.every((t) => ids.has(t)) && p.tools.every((t) => p.build({}).includes(t)));
    const full = Object.fromEntries(p.arguments.map((a) => [a.name, 'test value']));
    const got = await rpcAt(path, { jsonrpc: '2.0', id: 72, method: 'prompts/get', params: { name: p.name, arguments: full } });
    check(`prompts/get ${p.name}`, got.result?.messages?.[0]?.content?.text?.includes('test value'));
    if (p.arguments.some((a) => a.required)) {
      const bad = await rpcAt(path, { jsonrpc: '2.0', id: 73, method: 'prompts/get', params: { name: p.name, arguments: {} } });
      check(`prompts/get ${p.name} rejects missing required arguments`, bad.error?.code === -32602);
    }
  }
}
const unknownPrompt = await rpcAt('/mcp', { jsonrpc: '2.0', id: 74, method: 'prompts/get', params: { name: 'nope' } });
check('unknown prompt rejected', unknownPrompt.error?.code === -32602);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
