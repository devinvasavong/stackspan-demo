// Preview health check target (STACKSPAN_HEALTH_PATH=/api/health).
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok" });
}
