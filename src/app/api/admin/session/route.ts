import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/db";
import {
  encodeSessionToken,
  SESSION_COOKIE_CONFIG
} from "@/lib/auth";

// Default local editorial passcode & 2FA verification PIN for initial Version 1 setup.
// Override via AHW_STAFF_PASSCODE / AHW_2FA_CODE in production environment variables.
const DEFAULT_PASSCODE = process.env.AHW_STAFF_PASSCODE || "AfriHealth2026!";
const DEFAULT_2FA_CODE = process.env.AHW_2FA_CODE || "246810";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const staffId = String(body.staffId || "").trim();
    const passcode = String(body.passcode || "").trim();
    const twoFactorCode = String(body.twoFactorCode || "").trim();

    if (passcode !== DEFAULT_PASSCODE) {
      return NextResponse.json(
        { error: "Invalid editorial staff passcode." },
        { status: 401 }
      );
    }

    const db = await readDatabase();
    const staff = db.staffAccounts.find((s) => s.id === staffId);
    if (!staff) {
      return NextResponse.json({ error: "Selected staff role account not found." }, { status: 404 });
    }

    if (staff.twoFactorEnabled && twoFactorCode !== DEFAULT_2FA_CODE) {
      return NextResponse.json(
        { error: "Invalid 6-digit 2FA verification code." },
        { status: 401 }
      );
    }

    const token = encodeSessionToken({
      staffId: staff.id,
      name: staff.name,
      email: staff.email,
      role: staff.role,
      twoFactorVerified: true,
      issuedAt: Date.now()
    });

    db.auditLog.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorName: staff.name,
      actorRole: staff.role,
      action: "Authenticated into Administrative Dashboard (2FA Verified)",
      targetTitle: staff.roleLabel
    });
    await writeDatabase(db);

    const response = NextResponse.json({
      ok: true,
      staff: {
        name: staff.name,
        role: staff.role,
        roleLabel: staff.roleLabel
      }
    });

    response.cookies.set(SESSION_COOKIE_CONFIG.name, token, SESSION_COOKIE_CONFIG.options);
    return response;
  } catch {
    return NextResponse.json({ error: "Authentication error." }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(SESSION_COOKIE_CONFIG.name);
  return response;
}
