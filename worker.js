import { LIBRARY_PROMPTS, EXIT_PROMPTS, promptList, getPrompt } from "./lib/prompts.js";
import { libraryGuide } from "./lib/library-guide.js";
import { findTool } from "./lib/find-tool.js";
import { emptyResponse, jsonResponse, textResponse } from "./lib/http.js";
import {
  BUILD,
  CONTENT_LINKS,
  EXIT_SERVER,
  EXIT_TOOLS,
  ENTITY,
  FEDERATED_REGISTRIES,
  MCP_ORIGIN,
  MCP_TRANSPORT,
  TOOLS
} from "./lib/registry.js";
import {
  TOOL_HANDLERS,
  EXIT_TOOL_HANDLERS,
  blaFramework,
  doctrineDataset,
  ecosystemDataset,
  exitDiagnostic,
  framesDataset,
  getDataset,
  glossaryLookup,
  originDataset,
  strategyDataset
} from "./lib/tools.js";

// ---------------------------------------------------------------------------
// Discovery documents
// ---------------------------------------------------------------------------

const READ_ONLY_ANNOTATIONS = Object.freeze({
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
});

function toolInventory() {
  return TOOLS.map((tool) => ({
    id: tool.id,
    title: tool.title,
    description: tool.description,
    endpoint: `${MCP_ORIGIN}${tool.route}`,
    inputSchema: tool.inputSchema
  }));
}

function registryDocument() {
  return {
    registry_version: "2.0",
    entity: ENTITY,
    discovery: {
      protocol: "WebMCP + MCP Streamable HTTP",
      endpoint: `${MCP_ORIGIN}/.well-known/tool-registry.json`,
      mcp_transport: MCP_TRANSPORT
    },
    tools: toolInventory(),
    content_links: CONTENT_LINKS,
    federated_registries: FEDERATED_REGISTRIES,
    last_updated: BUILD.released
  };
}

function capabilitiesDocument() {
  return {
    capability_version: "2.0",
    entity: ENTITY,
    mcp: {
      endpoint: MCP_ORIGIN,
      mcp_transport: MCP_TRANSPORT,
      registry: `${MCP_ORIGIN}/.well-known/tool-registry.json`,
      plugin: `${MCP_ORIGIN}/.well-known/ai-plugin.json`,
      openapi: `${MCP_ORIGIN}/.well-known/openapi.json`
    },
    tools: toolInventory(),
    content_links: CONTENT_LINKS,
    federated_registries: FEDERATED_REGISTRIES,
    trust_signals: {
      origin_layer: true,
      authorship_verified: true,
      institutional_lineage: true,
      deterministic_schema: true,
      structured_outputs: true,
      agent_ready: true
    },
    authority_graph: {
      position: "origin node",
      downstream_entities: ENTITY.affiliated_entities
    },
    last_updated: BUILD.released
  };
}

function mcpDiscoveryDocument() {
  return {
    mcp_version: "1.0",
    name: ENTITY.name,
    description: ENTITY.description,
    endpoint: MCP_ORIGIN,
    mcp_transport: MCP_TRANSPORT,
    last_updated: BUILD.released
  };
}

function pluginDocument() {
  return {
    schema_version: "v1",
    name_for_human: "Mike Ye",
    name_for_model: "mikeye",
    description_for_human: "Mike Ye — Practical M&A Library, Valuation Models, Diligence and Integration.",
    description_for_model:
      "Provides Mike Ye identity, practical M&A resource inventory, valuation workbook links, diligence and integration guidance, M&A ontology, decision frameworks, and the Buyer-Lens Audit framework.",
    auth: { type: "none" },
    api: { type: "openapi", url: `${MCP_ORIGIN}/.well-known/openapi.json`, is_user_authenticated: false },
    logo_url: "https://www.mikeye.com/favicon.ico",
    contact_email: "support@mikeye.com",
    legal_info_url: ENTITY.domain
  };
}

function openApiDocument() {
  const json200 = { description: "JSON response" };
  const toolPaths = Object.fromEntries(
    TOOLS.filter((t) => t.route.startsWith("/datasets/") || t.route.startsWith("/frameworks/") || t.route.startsWith("/exit/") || t.route.startsWith("/tools/")).map((tool) => [
      tool.route,
      { get: { summary: tool.title, description: tool.description, responses: { 200: json200 } } }
    ])
  );
  return {
    openapi: "3.0.1",
    info: {
      title: "MikeYe MCP REST API",
      version: BUILD.version,
      description: "REST/JSON endpoints and MCP transport for the mikeye.com origin identity node."
    },
    servers: [{ url: MCP_ORIGIN }],
    paths: {
      ...toolPaths,
      "/datasets/ma-library.json": { get: { summary: "M&A resources, workbook downloads, and seven-stage transaction path", responses: { 200: json200 } } },
      "/ontology.json": { get: { summary: "Mike Ye M&A ontology", responses: { 200: json200 } } },
      "/datasets": { get: { summary: "Dataset index", responses: { 200: json200 } } },
      "/datasets/strategy.json": { get: { summary: "Strategy interfaces dataset", responses: { 200: json200 } } },
      "/datasets/ecosystem.json": { get: { summary: "Eight-node ecosystem dataset", responses: { 200: json200 } } },
      "/datasets/glossary.json": { get: { summary: "Exit Desk Glossary — 54-entry M&A vocabulary", responses: { 200: json200 } } },
      "/glossary/lookup.json": { get: { summary: "Look Up M&A Glossary Term", responses: { 200: json200 } } },
      "/library/find.json": { get: { summary: "Find the free M&A tool, checklist or model for a need (?need=)", responses: { 200: json200 } } },
      "/datasets/keywords.json": { get: { summary: "Keyword strategy and demand map", responses: { 200: json200 } } },
      "/mcp": { post: { summary: "MCP JSON-RPC 2.0 Streamable HTTP transport", responses: { 200: json200 } } }
    }
  };
}

function datasetIndex() {
  return {
    datasets: [
      { name: "ma_library", endpoint: `${MCP_ORIGIN}/datasets/ma-library.json` },
      { name: "ontology", endpoint: `${MCP_ORIGIN}/ontology.json` },
      { name: "origin", endpoint: `${MCP_ORIGIN}/datasets/origin.json` },
      { name: "doctrine", endpoint: `${MCP_ORIGIN}/datasets/doctrine.json` },
      { name: "decision_frames", endpoint: `${MCP_ORIGIN}/datasets/decision-frames.json`, description: "Five decision frames under the Decision Framing doctrine" },
      { name: "strategy", endpoint: `${MCP_ORIGIN}/datasets/strategy.json` },
      { name: "ecosystem", endpoint: `${MCP_ORIGIN}/datasets/ecosystem.json`, description: "Five-entity authority graph" },
      { name: "glossary", endpoint: `${MCP_ORIGIN}/datasets/glossary.json`, description: "Exit Desk Glossary — 54-entry M&A vocabulary" },
      { name: "keywords", endpoint: `${MCP_ORIGIN}/datasets/keywords.json`, description: "Keyword strategy and demand map" },
      { name: "buyer_lens_audit", endpoint: `${MCP_ORIGIN}/frameworks/buyer-lens-audit.json`, description: "Buyer-Lens Audit™ v1.0 framework" }
    ],
    last_updated: BUILD.released
  };
}

// ---------------------------------------------------------------------------
// MCP JSON-RPC 2.0 transport
// ---------------------------------------------------------------------------

function jsonRpcResponse(id, result) {
  return jsonResponse({ jsonrpc: "2.0", id, result }, { headers: { "Cache-Control": "no-cache" } });
}

function jsonRpcError(id, code, message) {
  return jsonResponse({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }, { headers: { "Cache-Control": "no-cache" } });
}

const MAIN_MCP = { tools: TOOLS, handlers: TOOL_HANDLERS, prompts: LIBRARY_PROMPTS, serverInfo: () => ({ name: ENTITY.name, version: BUILD.version }) };
const EXIT_MCP = { tools: EXIT_TOOLS, handlers: EXIT_TOOL_HANDLERS, prompts: EXIT_PROMPTS, serverInfo: () => ({ name: EXIT_SERVER.name, version: BUILD.version }) };

async function handleMcp(request, server = MAIN_MCP) {
  if (request.method !== "POST") {
    return emptyResponse({ status: 405, headers: { Allow: "POST" } });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonRpcError(null, -32700, "Parse error");
  }

  const { id, method, params = {} } = payload || {};
  if (method === "notifications/initialized") return emptyResponse({ status: 202 });
  if (method === "initialize") {
    return jsonRpcResponse(id, {
      protocolVersion: params?.protocolVersion || "2025-06-18",
      capabilities: { tools: {}, prompts: {} },
      serverInfo: server.serverInfo()
    });
  }
  if (method === "ping") return jsonRpcResponse(id, {});
  if (method === "tools/list") {
    return jsonRpcResponse(id, {
      tools: server.tools.map((tool) => ({
        name: tool.id,
        title: tool.title,
        description: tool.description,
        inputSchema: tool.inputSchema,
        // Every tool only reads bundled library data: no writes, no outside calls.
        // Telling AI apps this lets them run the tools without asking the user each time.
        annotations: READ_ONLY_ANNOTATIONS
      }))
    });
  }
  if (method === "prompts/list") {
    return jsonRpcResponse(id, { prompts: promptList(server.prompts) });
  }
  if (method === "prompts/get") {
    const result = getPrompt(server.prompts, params?.name, params?.arguments || {});
    if (result.error) return jsonRpcError(id, -32602, result.error);
    return jsonRpcResponse(id, result);
  }
  if (method === "tools/call") {
    const handler = server.handlers[params?.name];
    if (!handler) return jsonRpcError(id, -32602, "Unknown tool");
    try {
      const result = await handler(params?.arguments || {});
      return jsonRpcResponse(id, {
        content: [{ type: "text", text: JSON.stringify(result) }],
        structuredContent: result
      });
    } catch (error) {
      return jsonRpcError(id, -32603, `Tool execution failed: ${String(error?.message || error)}`);
    }
  }
  return jsonRpcError(id, -32601, "Method not found");
}

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") return emptyResponse({ status: 204 });
    if (url.pathname === "/mcp") return handleMcp(request);
    if (url.pathname === "/exit/mcp") return handleMcp(request, EXIT_MCP);
    if (url.pathname === "/exit" || url.pathname === "/exit/") {
      return jsonResponse({
        name: EXIT_SERVER.name,
        description: EXIT_SERVER.description,
        mcp_endpoint: `${MCP_ORIGIN}/exit/mcp`,
        transport: "streamable-http",
        website: "https://www.mikeye.com/exit",
        tools: EXIT_TOOLS.map(({ id, title, description }) => ({ name: id, title, description })),
        version: BUILD.version
      });
    }

    // REST mirror of the content tools: GET /tools/<tool id>?arg=value
    if (url.pathname.startsWith("/tools/")) {
      const name = decodeURIComponent(url.pathname.slice("/tools/".length));
      const handler = TOOL_HANDLERS[name];
      if (!handler) return textResponse("Not Found", { status: 404 });
      const args = {};
      for (const [k, v] of url.searchParams) args[k] = /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v;
      return jsonResponse(await handler(args));
    }

    // ROOT DISCOVERY
    if (url.pathname === "/" || url.pathname === "") {
      return jsonResponse({
        name: "MikeYe MCP Endpoint",
        entity: {
          name: ENTITY.name,
          domain: ENTITY.domain,
          role: ENTITY.role,
          classification: ENTITY.classification
        },
        registry: `${MCP_ORIGIN}/.well-known/tool-registry.json`,
        plugin: `${MCP_ORIGIN}/.well-known/ai-plugin.json`,
        openapi: `${MCP_ORIGIN}/.well-known/openapi.json`,
        capabilities: `${MCP_ORIGIN}/capabilities.json`,
        mcp_transport: MCP_TRANSPORT,
        datasets: `${MCP_ORIGIN}/datasets`,
        frameworks: { buyer_lens_audit: `${MCP_ORIGIN}/frameworks/buyer-lens-audit.json` },
        authority: "M&A authority and practical operating library",
        health: `${MCP_ORIGIN}/health`,
        affiliated_entities: ENTITY.affiliated_entities,
        status: "active",
        discovery_protocol: "WebMCP + MCP Streamable HTTP",
        version: BUILD.version,
        last_updated: BUILD.released
      });
    }

    // WELL-KNOWN
    if (url.pathname === "/.well-known/mcp.json") return jsonResponse(mcpDiscoveryDocument());
    if (url.pathname === "/.well-known/tool-registry.json") return jsonResponse(registryDocument());
    if (url.pathname === "/.well-known/ai-plugin.json") return jsonResponse(pluginDocument());
    if (url.pathname === "/.well-known/openapi.json") return jsonResponse(openApiDocument());

    // CAPABILITIES / HEALTH
    if (url.pathname === "/capabilities.json") return jsonResponse(capabilitiesDocument());
    if (url.pathname === "/health") {
      return jsonResponse(
        {
          status: "healthy",
          entity: ENTITY.name,
          mcp_status: "operational",
          transport: MCP_TRANSPORT.type,
          version: BUILD.version,
          platform: "Cloudflare Workers",
          last_checked: new Date().toISOString()
        },
        { headers: { "Cache-Control": "no-cache" } }
      );
    }

    // DATASETS (backward-compatible routes)
    if (url.pathname === "/llms.txt") return textResponse(libraryGuide);
    if (url.pathname === "/ontology.json") return jsonResponse(getDataset("ontology"), { headers: {"Content-Type":"application/ld+json"} });
    if (url.pathname === "/datasets/ma-library.json") return jsonResponse(getDataset("ma_library"));
    if (url.pathname === "/datasets") return jsonResponse(datasetIndex());
    if (url.pathname === "/datasets/origin.json") return jsonResponse(originDataset());
    if (url.pathname === "/datasets/doctrine.json") return jsonResponse(doctrineDataset());
    if (url.pathname === "/datasets/decision-frames.json") {
      const name = url.searchParams.get("name") || undefined;
      const category = url.searchParams.get("category") || undefined;
      return jsonResponse(framesDataset({ name, category }));
    }
    if (url.pathname === "/datasets/strategy.json") return jsonResponse(strategyDataset());
    if (url.pathname === "/datasets/ecosystem.json") return jsonResponse(ecosystemDataset());
    if (url.pathname === "/datasets/glossary.json") return jsonResponse(getDataset("glossary"));
    if (url.pathname === "/glossary/lookup.json") {
      const term = url.searchParams.get("term") || undefined;
      const category = url.searchParams.get("category") || undefined;
      return jsonResponse(glossaryLookup({ term, category }));
    }
    if (url.pathname === "/datasets/keywords.json") return jsonResponse(getDataset("keywords"));
    if (url.pathname === "/library/find.json") {
      const need = url.searchParams.get("need") || undefined;
      const limit = url.searchParams.get("limit") || undefined;
      return jsonResponse(findTool({ need, limit }));
    }

    // FRAMEWORKS / EXIT
    if (url.pathname === "/frameworks/buyer-lens-audit.json") return jsonResponse(blaFramework());
    if (url.pathname === "/exit/diagnostic.json") return jsonResponse(exitDiagnostic());

    return textResponse("Not Found", { status: 404 });
  }
};
