"use client";

import { useEffect, type JSX } from "react";

export interface GlobalErrorProps {
  readonly error: unknown;
  readonly reset: () => void;
  readonly retry?: () => void;
}

function getErrorDigest(err: unknown): string {
  if (
    typeof err === "object" &&
    err !== null &&
    "digest" in err &&
    typeof (err as { digest?: unknown }).digest === "string"
  ) {
    return (err as { digest: string }).digest;
  }
  return "ROOT_DIGEST_NA";
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps): JSX.Element {
  const digest = getErrorDigest(error);

  useEffect(() => {
    console.error("[PIXELS Global Layout Boundary]", error);
    try {
      fetch("/api/alerts/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Client-Side Global Error Crash",
          severity: "CRITICAL",
          message: String(error instanceof Error ? error.message : error),
          context: { digest, url: window.location.href },
        }),
      }).catch(() => {});
    } catch {}
  }, [error, digest]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#F4F4F2",
          color: "#1C1C1C",
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          userSelect: "none",
          WebkitUserSelect: "none",
        }}
      >
        <title>PIXELS // Critical System Recovery</title>
        <main
          style={{
            width: "100%",
            maxWidth: "720px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #1C1C1C",
            padding: "40px",
            clipPath:
              "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#69984b",
              color: "#1C1C1C",
              padding: "6px 12px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            CRITICAL ROOT BOUNDARY // DIGEST: {digest}
          </div>

          <h1
            style={{
              marginTop: "24px",
              marginBottom: "12px",
              fontSize: "32px",
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            ROOT SYSTEM INTERRUPTED.
          </h1>

          <p
            style={{
              fontSize: "13px",
              lineHeight: 1.6,
              color: "#1C1C1C",
              marginBottom: "28px",
            }}
          >
            PIXELS isolated an unexpected root-level exception. Reinitialize the
            application shell below or reach our engineering desk directly.
          </p>

          <button
            type="button"
            onClick={() => reset()}
            style={{
              height: "48px",
              padding: "0 28px",
              backgroundColor: "#69984b",
              color: "#1C1C1C",
              border: "none",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            REINITIALIZE SYSTEM
          </button>

          <div
            style={{
              marginTop: "32px",
              paddingTop: "20px",
              borderTop: "1px solid #C8C8C8",
              fontSize: "12px",
            }}
          >
            <strong>DIRECT CONTACTS:</strong> PIXLES.INQUIRY@GMAIL.COM |
            +201011654789
          </div>
        </main>
      </body>
    </html>
  );
}
