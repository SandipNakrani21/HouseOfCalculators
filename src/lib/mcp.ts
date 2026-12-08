import { LOCALES } from "@/config/locales";
import { llmsText } from "@/lib/llms";
import { absoluteUrl } from "@/lib/routes";
import { readyLocales, SITE_NAME } from "@/lib/seo";

// A public, read-only catalogue; no user inputs, credentials or remote fetches.
export const MCP_PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26"];
export const MCP_INFO = { name: "com.thecalculatorshouse/catalog", title: SITE_NAME + " catalogue", version: "1.0.0" };
export const MCP_CAPABILITIES = { resources: { subscribe: false, listChanged: false } };
export function catalogResources() {
  return readyLocales().map(locale => ({
    uri: absoluteUrl("/" + LOCALES[locale].path + "/llms.txt"),
    name: "catalog-" + LOCALES[locale].path, title: SITE_NAME + " — " + LOCALES[locale].native,
    description: "Public tool directory and source links; calculator inputs are not collected.", mimeType: "text/plain",
  }));
}
/** Experimental SEP-1649 discovery, matching the implemented protocol and endpoint. */
export function mcpServerCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    name: MCP_INFO.name, version: "1.0", serverInfo: MCP_INFO, protocolVersion: MCP_PROTOCOLS[0],
    description: "Read-only multilingual catalogue of public calculators, converters and guides.",
    documentationUrl: absoluteUrl("/agents.md"),
    transport: { type: "streamable-http", endpoint: absoluteUrl("/api/mcp") },
    capabilities: MCP_CAPABILITIES, authentication: { required: false, schemes: [] },
    resources: [...catalogResources(), { uri: "mcp://server-card.json", name: "server-card", mimeType: "application/json" }],
  };
}
export function readCatalogResource(uri: string) {
  if (uri === "mcp://server-card.json") return { uri, mimeType: "application/json", text: JSON.stringify(mcpServerCard()) };
  const locale = readyLocales().find(code => uri === absoluteUrl("/" + LOCALES[code].path + "/llms.txt"));
  return locale ? { uri, mimeType: "text/plain", text: llmsText(locale) } : undefined;
}
