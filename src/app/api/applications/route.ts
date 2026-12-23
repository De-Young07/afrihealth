import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/db";
import { triageApplication } from "@/lib/autonomy";
import { ApplicationTrack } from "@/lib/types";

const VALID_TRACKS: ApplicationTrack[] = [
  "Internship Position",
  "Volunteer",
  "Health Reporter / Writer",
  "State Chapter Participation",
  "Institutional Partnership & Support"
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot anti-spam trap
    if (body.websiteUrlTrap && String(body.websiteUrlTrap).trim() !== "") {
      return NextResponse.json({ ok: true, referenceCode: "AHW-FILTERED" });
    }

    const track = body.track as ApplicationTrack;
    const fullName = String(body.fullName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const organisation = String(body.organisation || "").trim();
    const countryCode = String(body.countryCode || "NG").trim().toUpperCase();
    const regionName = String(body.regionName || "").trim();
    const backgroundSummary = String(body.backgroundSummary || "").trim();
    const portfolioOrLinkedIn = String(body.portfolioOrLinkedIn || "").trim();
    const ndpaConsent = Boolean(body.ndpaConsent);

    if (!VALID_TRACKS.includes(track)) {
      return NextResponse.json({ error: "Please select a valid application or partnership track." }, { status: 400 });
    }
    if (fullName.length < 2 || !email.includes("@") || phone.length < 7 || regionName.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name, valid email, phone number, and state/region." },
        { status: 400 }
      );
    }
    if (backgroundSummary.length < 20) {
      return NextResponse.json(
        { error: "Please share at least a brief summary (20+ characters) of your background or proposed collaboration." },
        { status: 400 }
      );
    }
    if (!ndpaConsent) {
      return NextResponse.json(
        { error: "Explicit data processing consent under the Nigeria Data Protection Act (NDPA) is required." },
        { status: 400 }
      );
    }

    const db = await readDatabase();
    const now = new Date().toISOString();
    const seq = 101 + db.applications.length;
    const referenceCode = `AHW-APP-2026-${seq}`;

    const triage = triageApplication({ track, organisation, backgroundSummary });

    db.applications.unshift({
      id: `app-${Date.now()}`,
      referenceCode,
      track,
      fullName,
      email,
      phone,
      organisation: organisation || undefined,
      countryCode,
      regionName,
      backgroundSummary,
      portfolioOrLinkedIn: portfolioOrLinkedIn || undefined,
      ndpaConsent: true,
      ndpaConsentTimestamp: now,
      priority: triage.priority,
      recommendedDesk: triage.recommendedDesk,
      status: "New",
      submittedAt: now
    });

    await writeDatabase(db);
    return NextResponse.json({
      ok: true,
      referenceCode,
      message: "Your submission has been securely logged with AfriHealth Watch."
    });
  } catch {
    return NextResponse.json({ error: "Unable to process your submission right now." }, { status: 500 });
  }
}
