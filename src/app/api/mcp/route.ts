import { SITE_ORIGIN } from "@/config/site";
import { catalogResources, MCP_CAPABILITIES, MCP_INFO, MCP_PROTOCOLS, readCatalogResource } from "@/lib/mcp";
export const runtime = "nodejs";
const MAX_BODY = 4096;
const headers = { "Cache-Control": "no-store" };
function permittedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  return !origin || origin === new URL(SITE_ORIGIN).origin || (process.env.NODE_ENV === "development" && ["http://127.0.0.1:3000", "http://localhost:3000"].includes(origin));
}
const error = (id: string | number | null, code: number, message: string, status = 200) => Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers });
export async function POST(request: Request): Promise<Response> {
  if (!permittedOrigin(request)) return new Response(null, { status: 403, headers });
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return new Response(null, { status: 415, headers });
  const accept = request.headers.get("accept") ?? "";
  if (!accept.includes("application/json") || !accept.includes("text/event-stream")) return new Response(null, { status: 406, headers });
  const protocol = request.headers.get("mcp-protocol-version");
  if (protocol && !MCP_PROTOCOLS.includes(protocol)) return error(null, -32600, "Unsupported protocol version", 400);
  if (Number(request.headers.get("content-length")) > MAX_BODY) return new Response(null, { status: 413, headers });
  const reader = request.body?.getReader();
  if (!reader) return error(null, -32700, "Missing JSON body", 400);
  const chunks: Uint8Array[] = []; let bytes = 0;
  try {
    for (;;) { const chunk = await reader.read(); if (chunk.done) break; bytes += chunk.value.byteLength;
      if (bytes > MAX_BODY) { await reader.cancel(); return new Response(null, { status: 413, headers }); }
      chunks.push(chunk.value);
    }
  } finally { reader.releaseLock(); }
  let message: unknown;
  try { const body = new Uint8Array(bytes); let offset = 0; for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; } message = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(body)); }
  catch { return error(null, -32700, "Invalid JSON", 400); }
  if (!message || typeof message !== "object" || Array.isArray(message)) return error(null, -32600, "Invalid request", 400);
  const m = message as Record<string, unknown>;
  const id = m.id === undefined ? null : typeof m.id === "string" || typeof m.id === "number" ? m.id : null;
  if (m.jsonrpc !== "2.0" || typeof m.method !== "string" || (m.id !== undefined && id === null)) return error(null, -32600, "Invalid request", 400);
  if (m.id === undefined) return m.method === "notifications/initialized" || m.method === "notifications/cancelled" ? new Response(null, { status: 202, headers }) : error(null, -32600, "Unknown notification", 400);
  if (m.params !== undefined && (!m.params || typeof m.params !== "object" || Array.isArray(m.params))) return error(id, -32602, "Invalid parameters");
  const params = (m.params ?? {}) as Record<string, unknown>;
  const success = (result: unknown) => Response.json({ jsonrpc: "2.0", id, result }, { headers });
  if (m.method === "initialize") {
    const info = params.clientInfo;
    if (typeof params.protocolVersion !== "string" || !info || typeof info !== "object" || Array.isArray(info) || typeof (info as Record<string, unknown>).name !== "string" || typeof (info as Record<string, unknown>).version !== "string" || !params.capabilities || typeof params.capabilities !== "object" || Array.isArray(params.capabilities)) return error(id, -32602, "Initialization parameters required");
    return success({ protocolVersion: MCP_PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : MCP_PROTOCOLS[0], serverInfo: MCP_INFO, capabilities: MCP_CAPABILITIES });
  }
  if (m.method === "ping") return success({});
  if (m.method === "resources/list") return success({ resources: [...catalogResources(), { uri: "mcp://server-card.json", name: "server-card", mimeType: "application/json" }] });
  if (m.method === "resources/templates/list") return success({ resourceTemplates: [] });
  if (m.method === "resources/read") {
    if (typeof params.uri !== "string") return error(id, -32602, "A known public resource URI is required");
    const content = readCatalogResource(params.uri);
    return content ? success({ contents: [content] }) : error(id, -32002, "Resource not found");
  }
  return error(id, -32601, "Method not found");
}
export function GET(request: Request): Response {
  return new Response(null, { status: permittedOrigin(request) ? 405 : 403, headers: { ...headers, Allow: "POST" } });
}
