import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { dispatchAlert } from "@/lib/alerts";

export const dynamic = "force-dynamic";

const MAX_WEBHOOK_BODY_BYTES = 32 * 1024;

const genericAlertSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  message: z.string().trim().min(1).max(2000).optional(),
  severity: z.enum(["CRITICAL", "HIGH", "WARNING", "INFO"]).optional(),
  context: z.record(z.string(), z.unknown()).optional(),
});

function isSecretMatch(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const secret = process.env.ALERTS_WEBHOOK_SECRET;
  const authHeader = request.headers.get("x-alerts-secret");

  // Protect alert webhook endpoint with constant-time secret verification
  if (!secret || !isSecretMatch(authHeader, secret)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_WEBHOOK_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Payload too large" },
      { status: 413, headers: { "Cache-Control": "no-store" } }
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
  const parsedGeneric = genericAlertSchema.safeParse(body);
  const title = parsedGeneric.success
    ? (parsedGeneric.data.title ?? "Site Incident Detected")
    : "Site Incident Detected";
  const message = parsedGeneric.success
    ? (parsedGeneric.data.message ?? JSON.stringify(body).slice(0, 2000))
    : JSON.stringify(body).slice(0, 2000);
  const severity = parsedGeneric.success
    ? (parsedGeneric.data.severity ?? "HIGH")
    : "HIGH";

  await dispatchAlert({
    title,
    severity,
    message,
    context: parsedGeneric.success ? parsedGeneric.data.context : undefined,
  });

  return NextResponse.json(
    { ok: true, delivered: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}
