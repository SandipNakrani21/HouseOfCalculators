/* Public, read-only page navigation tool. Runs before React hydration. */
(() => {
  try {
    const context = document.modelContext ?? navigator.modelContext;
    if (typeof context?.registerTool !== 'function') return;
    const ready = context.registerTool({
      name: 'find_public_page_links',
      description: 'Find public links already present in the current page navigation and main content. Returns link titles and same-site URLs without navigating or changing anything. This is not the full site catalogue; use search_calculators_house for catalogue search after the page is interactive.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 100, description: 'Words from a tool or topic title.' },
          limit: { type: 'integer', minimum: 1, maximum: 10, description: 'Maximum results, defaults to 5.' },
        },
        required: ['query'], additionalProperties: false,
      },
      annotations: { readOnlyHint: true, consequentialHint: false },
      async execute(input, options) {
        options?.signal?.throwIfAborted();
        if (!input || typeof input !== 'object' || Array.isArray(input)) throw new TypeError('Expected query and optional limit.');
        if (Object.keys(input).some(key => key !== 'query' && key !== 'limit')) throw new TypeError('Unknown parameter.');
        const { query, limit = 5 } = input;
        if (typeof query !== 'string' || !query.trim() || query.length > 100) throw new TypeError('Query must contain 1 to 100 characters.');
        if (!Number.isInteger(limit) || limit < 1 || limit > 10) throw new TypeError('Limit must be an integer from 1 to 10.');
        if (document.readyState === 'loading') {
          await new Promise((resolve, reject) => {
            const done = () => { options?.signal?.removeEventListener('abort', abort); resolve(); };
            const abort = () => { document.removeEventListener('DOMContentLoaded', done); reject(options.signal.reason); };
            document.addEventListener('DOMContentLoaded', done, { once: true });
            options?.signal?.addEventListener('abort', abort, { once: true });
          });
        }
        options?.signal?.throwIfAborted();
        const words = query.toLocaleLowerCase().trim().split(/\s+/);
        const results = [], seen = new Set();
        for (const link of document.querySelectorAll('header a[href], main a[href]')) {
          if (link.closest('[hidden], [aria-hidden="true"]')) continue;
          const title = (link.textContent || link.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ');
          const url = new URL(link.getAttribute('href'), location.href);
          if (url.origin !== location.origin || !['http:', 'https:'].includes(url.protocol) || url.hash || url.search || seen.has(url.href)) continue;
          if (!words.every(word => title.toLocaleLowerCase().includes(word))) continue;
          seen.add(url.href); results.push({ title, url: url.href });
          if (results.length >= limit) break;
        }
        return JSON.stringify({ results });
      },
    });
    const settled = Promise.resolve(ready).catch(() => console.warn('Page-link WebMCP registration was unavailable.'));
    context.waitForToolsUntil?.(settled);
  } catch {
    console.warn('Page-link WebMCP registration was unavailable.');
  }
})();
