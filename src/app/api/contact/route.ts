import { NextResponse } from "next/server";
import { readDatabase, writeDatabase } from "@/lib/db";
import { triageEnquiry } from "@/lib/autonomy";
import { ContactEnquiry } from "@/lib/types";

const VALID_TYPES: ContactEnquiry["enquiryType"][] = [
  "General Enquiry",
  "Media & Press Enquiry",
  "Partnership & Institutional Support",
  "Research Collaboration",
  "Editorial Correction Request"
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.companyFaxTrap && String(body.companyFaxTrap).trim() !== "") {
      return NextResponse.json({ ok: true, referenceCode: "AHW-FILTERED" });
    }

    const enquiryType = body.enquiryType as ContactEnquiry["enquiryType"];
    const fullName = String(body.fullName || "").trim();
    const organisation = String(body.organisation || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();
    const ndpaConsent = Boolean(body.ndpaConsent);

    if (!VALID_TYPES.includes(enquiryType)) {
      return NextResponse.json({ error: "Please choose a valid enquiry category." }, { status: 400 });
    }
    if (fullName.length < 2 || !email.includes("@") || subject.length < 4 || message.length < 15) {
      return NextResponse.json(
        { error: "Please complete your name, valid email, subject, and message." },
        { status: 400 }
      );
    }
    if (!ndpaConsent) {
      return NextResponse.json(
        { error: "Please confirm data protection consent under the Nigeria Data Protection Act (NDPA)." },
        { status: 400 }
      );
    }

    const db = await readDatabase();
    const now = new Date().toISOString();
    const referenceCode = `AHW-ENQ-2026-${201 + db.enquiries.length}`;

    const triage = triageEnquiry({ enquiryType, subject, message });

    db.enquiries.unshift({
      id: `enq-${Date.now()}`,
      referenceCode,
      enquiryType,
      fullName,
      organisation: organisation || undefined,
      email,
      phone: phone || undefined,
      subject,
      message,
      ndpaConsent: true,
      priority: triage.priority,
      recommendedDesk: triage.recommendedDesk,
      submittedAt: now,
      status: "Unread"
    });

    await writeDatabase(db);
    return NextResponse.json({
      ok: true,
      referenceCode,
      message: "Thank you. Your enquiry has been received by the AfriHealth Watch desk."
    });
  } catch {
    return NextResponse.json({ error: "Unable to send message right now." }, { status: 500 });
  }
}
