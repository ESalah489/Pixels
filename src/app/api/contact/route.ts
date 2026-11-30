import { NextResponse, type NextRequest } from "next/server";
import { sendContactLeadAlert } from "@/lib/alerts";
import {
  checkRateLimit,
  contactFormSchema,
  isHoneypotTriggered,
  sanitizeInput,
} from "@/lib/security";
import { generateReferenceCode } from "@/utils/formatters";
import type { ContactApiResponse } from "@/types";

function extractClientIp(request: NextRequest): string {
  const vercelIp = request.headers.get("x-vercel-ip")?.trim();
  if (vercelIp) return vercelIp;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const clientIp = parts[0];
    if (clientIp) return clientIp;
  }

  return "127.0.0.1";
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ContactApiResponse>> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 32 * 1024) {
    return NextResponse.json(
      {
        ok: false,
        error: "Payload too large. Maximum permitted request body is 32KB.",
      },
      {
        status: 413,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const clientIp = extractClientIp(request);
  const rateStatus = checkRateLimit(clientIp);

  if (!rateStatus.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit exceeded. Retry in ${rateStatus.retryAfterSeconds}s or contact PIXLES.INQUIRY@GMAIL.COM directly.`,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateStatus.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Malformed JSON payload.",
      },
      {
        status: 400,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "websiteHoneypot" in rawBody &&
    typeof (rawBody as Record<string, unknown>).websiteHoneypot === "string" &&
    isHoneypotTriggered((rawBody as Record<string, string>).websiteHoneypot)
  ) {
    // Silent honeypot sink so automated bots do not probe further
    return NextResponse.json(
      {
        ok: true,
        referenceCode: generateReferenceCode("PXL"),
        timestamp: new Date().toISOString(),
        message: "Specification logged.",
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const parsed = contactFormSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = [];
      }
      fieldErrors[key].push(issue.message);
    }

    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed for one or more specification fields.",
        fieldErrors,
      },
      {
        status: 422,
        headers: { "Cache-Control": "no-store" },
      }
    );
  }

  const sanitizedRecord = {
    name: sanitizeInput(parsed.data.name),
    email: sanitizeInput(parsed.data.email),
    phone: sanitizeInput(parsed.data.phone),
    company: sanitizeInput(parsed.data.company),
    scope: parsed.data.scope,
    budget: sanitizeInput(parsed.data.budget),
    message: sanitizeInput(parsed.data.message),
  };

  const referenceCode = generateReferenceCode("PXL");

  // Send real-time instant notification to Telegram Bot
  try {
    await sendContactLeadAlert({
      ...sanitizedRecord,
      referenceCode,
    });
  } catch (err) {
    console.error("[Contact Route] Failed to send Telegram lead alert:", err);
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      timestamp: new Date().toISOString(),
      message: `Brief registered for ${sanitizedRecord.name} (${sanitizedRecord.scope}). Principal response within 24h.`,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
        "X-RateLimit-Remaining": String(rateStatus.remaining),
      },
    }
  );
}
