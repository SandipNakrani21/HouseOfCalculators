import { mcpServerCard } from "@/lib/mcp";
export const dynamic = "force-static";
export function GET() { return Response.json(mcpServerCard()); }
