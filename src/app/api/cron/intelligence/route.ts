import { NextResponse } from "next/server";
import { getCurrentStaffSession, ROLE_METADATA } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { runAutonomousIntelligenceCycle } from "@/lib/autonomy";

export const dynamic = "force-dynamic";

async function authorizeCronOrAdmin(request: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization") || "";
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) {
    return true;
  }

  const session = await getCurrentStaffSession();
  if (session && ROLE_METADATA[session.role].canManageSettingsAndExport) {
    return true;
  }

  return false;
}

export async function GET(request: Request) {
  const authorized = await authorizeCronOrAdmin(request);
  if (!authorized) {
    return NextResponse.json(
      { error: "Unauthorized. Provide Bearer CRON_SECRET or sign in as Executive Director / Website Administrator." },
      { status: 401 }
    );
  }

  const db = await readDatabase();
  const result = await runAutonomousIntelligenceCycle(db, { pollExternalFeeds: true });
  await writeDatabase(db);

  return NextResponse.json({ ok: true, ...result });
}

export async function POST(request: Request) {
  return GET(request);
}
