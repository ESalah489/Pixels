import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const uptimeSeconds = process.uptime();

  return NextResponse.json(
    {
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(uptimeSeconds),
      version: "1.0.0",
      system: {
        environment: process.env.NODE_ENV ?? "development",
        nodeVersion: process.version,
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Content-Type": "application/json",
      },
    }
  );
}
