# The Calculators House: public catalogue access

The website provides a public, read-only catalogue of calculators, converters and guides in its supported languages. Calculator inputs are not accepted by this catalogue service.

- Directory: https://thecalculatorshouse.com/llms.txt
- Sitemap: https://thecalculatorshouse.com/sitemap.xml
- Experimental discovery card: https://thecalculatorshouse.com/.well-known/mcp/server-card.json
- MCP endpoint: https://thecalculatorshouse.com/api/mcp

The MCP endpoint supports protocol versions 2025-11-25, 2025-06-18 and 2025-03-26, using Streamable HTTP with JSON responses and no server-initiated SSE stream or sessions. Initialize a client using a supported version, then use resources/list and resources/read. Public resource URIs are explicitly listed; arbitrary URLs and local files are rejected. No authentication is required to read the same public catalogue available through llms.txt.

POST a single JSON-RPC 2.0 message with Content-Type: application/json and Accept: application/json, text/event-stream. resources/list returns the supported locale catalogues and the server card. resources/read takes a listed uri. There are no calculation tools, subscriptions, accounts or write operations. Request bodies are limited to 4096 bytes. Browser origins outside the site are rejected.

For a direct Markdown representation of the homepage, request it with Accept: text/markdown or open /en-us/index.md (replace en-us with a supported locale). The HTML page remains canonical. Results on the website are scoped estimates; consult the assumptions, sources and review dates on the relevant calculator.
