import { NextResponse } from "next/server";
import { getCurrentStaffSession, ROLE_METADATA } from "@/lib/auth";
import { readDatabase } from "@/lib/db";

function escapeCsvCell(val: unknown): string {
  const str = String(val ?? "");
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(request: Request) {
  const session = await getCurrentStaffSession();
  if (!session || !ROLE_METADATA[session.role].canManageSettingsAndExport) {
    return NextResponse.json(
      { error: "Only the Executive Director or Website Administrator can export full organisational records." },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") || "json";
  const db = await readDatabase();
  const dateStamp = new Date().toISOString().slice(0, 10);

  if (format === "applications-csv") {
    const header = [
      "ReferenceCode",
      "Track",
      "FullName",
      "Email",
      "Phone",
      "Organisation",
      "Country",
      "Region",
      "Status",
      "NDPAConsent",
      "SubmittedAt",
      "Summary"
    ].join(",");

    const rows = db.applications.map((a) =>
      [
        a.referenceCode,
        a.track,
        a.fullName,
        a.email,
        a.phone,
        a.organisation || "",
        a.countryCode,
        a.regionName,
        a.status,
        a.ndpaConsent ? "YES" : "NO",
        a.submittedAt,
        a.backgroundSummary
      ]
        .map(escapeCsvCell)
        .join(",")
    );

    return new NextResponse([header, ...rows].join("\r\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="afrihealthwatch-applications-${dateStamp}.csv"`
      }
    });
  }

  return new NextResponse(JSON.stringify(db, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="afrihealthwatch-full-backup-${dateStamp}.json"`
    }
  });
}
