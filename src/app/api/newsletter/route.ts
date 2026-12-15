import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/db";
import { NewsletterSubscriber } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const fullName = String(body.fullName || "").trim();
    const interestArea = (body.interestArea ||
      "All Public Health Dispatches") as NewsletterSubscriber["interestArea"];
    const ndpaConsent = Boolean(body.ndpaConsent ?? true);

    if (!email || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!ndpaConsent) {
      return NextResponse.json({ error: "Please confirm consent to receive AfriHealth Watch dispatches." }, { status: 400 });
    }

    const db = await readDatabase();
    const existing = db.subscribers.find((s) => s.email.toLowerCase() === email);
    if (existing) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "You are already subscribed to AfriHealth Watch dispatches."
      });
    }

    db.subscribers.unshift({
      id: `sub-${Date.now()}`,
      email,
      fullName: fullName || undefined,
      interestArea,
      ndpaConsent: true,
      subscribedAt: new Date().toISOString()
    });

    await writeDatabase(db);
    return NextResponse.json({
      ok: true,
      message: "Subscribed to AfriHealth Watch Public Health Briefing."
    });
  } catch {
    return NextResponse.json({ error: "Subscription failed. Please try again." }, { status: 500 });
  }
}
