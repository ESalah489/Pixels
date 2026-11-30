import { NextResponse, type NextRequest } from "next/server";
import { dispatchAlert } from "@/lib/alerts";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest): Promise<NextResponse> {
  const secret = process.env.ALERTS_WEBHOOK_SECRET;
  const authHeader = request.headers.get("x-alerts-secret");

  // Protect alert webhook endpoint: require configured secret and matching header
  if (!secret || authHeader !== secret) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 }
    );
  }

  // Handle Vercel Deployment Webhooks
  if (body.type && typeof body.type === "string") {
    const eventType = body.type;

    if (
      eventType === "deployment.error" ||
      eventType === "deployment.canceled" ||
      eventType === "deployment-error"
    ) {
      const payloadObj = (body.payload as Record<string, unknown>) ?? {};
      const deploymentObj =
        (payloadObj.deployment as Record<string, unknown>) ?? payloadObj;
      const name = String(deploymentObj.name ?? "PIXELS");
      const url = String(deploymentObj.url ?? "unknown");
      const meta = (deploymentObj.meta as Record<string, string>) ?? {};

      await dispatchAlert({
        title: `Vercel Deployment Failed [${eventType}]`,
        severity: "CRITICAL",
        message: `Project ${name} failed during deployment on URL https://${url}.\nCommit: ${meta.githubCommitMessage ?? "N/A"}\nBranch: ${meta.githubCommitRef ?? "N/A"}`,
        context: {
          deploymentId: deploymentObj.id,
          target: deploymentObj.target,
          url,
        },
      });

      return NextResponse.json({ ok: true, forwarded: true });
    }
  }

  // Handle Generic Incident or Uptime Monitor Payloads
  const title = String(body.title ?? "Site Incident Detected");
  const message = String(body.message ?? JSON.stringify(body));
  const severity = (body.severity as "CRITICAL" | "HIGH" | "WARNING" | "INFO") ?? "HIGH";

  await dispatchAlert({
    title,
    severity,
    message,
    context: body.context as Record<string, unknown> | undefined,
  });

  return NextResponse.json({ ok: true, delivered: true });
}
