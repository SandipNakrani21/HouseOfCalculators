/** Browser-native WebMCP; no polyfill, global data store or remote API required. */
type ToolContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    annotations: { readOnlyHint: boolean; consequentialHint: boolean };
    execute: (input: unknown, context?: { signal?: AbortSignal }) => Promise<string>;
  }, options?: { signal: AbortSignal }) => void | Promise<void>;
  unregisterTool?: (name: string) => void;
  waitForToolsUntil?: (ready: Promise<unknown>) => void;
};
type ContextOwner = { modelContext?: ToolContext };
const NAME = "search_calculators_house";

export function registerCatalogueTool(
  page: Document & ContextOwner,
  browser: Navigator & ContextOwner,
  search: (query: string, limit: number, signal?: AbortSignal) => Promise<unknown>,
): () => void {
  const controller = new AbortController();
  let model: ToolContext | undefined;
  let registered = false;
  const cleanup = () => {
    controller.abort();
    // Pre-Chrome-148 implementations do not support signal-based removal.
    if (registered) model?.unregisterTool?.(NAME);
    registered = false;
  };
  try {
    model = page.modelContext ?? browser.modelContext;
    if (typeof model?.registerTool !== "function") return () => {};
    const ready = model.registerTool({
      name: NAME,
      description: "Search The Calculators House public calculators, converters, tools and guides in the current language and selected country. Returns titles, descriptions and links; does not navigate, calculate personal results, change preferences or send inputs to a server.",
      inputSchema: { type: "object", properties: {
        query: { type: "string", minLength: 1, maxLength: 200, description: "Tool or topic to find, for example loan or percentage." },
        limit: { type: "integer", minimum: 1, maximum: 10, description: "Maximum number of results; defaults to 5." },
      }, required: ["query"], additionalProperties: false },
      annotations: { readOnlyHint: true, consequentialHint: false },
      async execute(input, context) {
        controller.signal.throwIfAborted();
        context?.signal?.throwIfAborted();
        if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Expected query and optional limit.");
        const args = input as Record<string, unknown>;
        if (Object.keys(args).some(key => key !== "query" && key !== "limit") || typeof args.query !== "string" || !args.query.trim() || args.query.length > 200) throw new TypeError("Query must contain 1 to 200 characters.");
        const limit = args.limit ?? 5;
        if (typeof limit !== "number" || !Number.isInteger(limit) || limit < 1 || limit > 10) throw new TypeError("Limit must be an integer from 1 to 10.");
        const results = await search(args.query.trim(), limit, context?.signal);
        controller.signal.throwIfAborted();
        context?.signal?.throwIfAborted();
        return JSON.stringify({ results });
      },
    }, { signal: controller.signal });
    registered = true;
    const settled = Promise.resolve(ready).catch(() => {
      registered = false;
      if (!controller.signal.aborted) console.warn("Public catalogue WebMCP registration was unavailable.");
    });
    model.waitForToolsUntil?.(settled);
  } catch {
    cleanup();
    console.warn("Public catalogue WebMCP registration was unavailable.");
  }
  return cleanup;
}
