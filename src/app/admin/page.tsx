import React from "react";
import type { Metadata } from "next";
import { getCurrentStaffSession } from "@/lib/auth";
import { readDatabase } from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editorial & Administrative Dashboard",
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const [session, db] = await Promise.all([
    getCurrentStaffSession(),
    readDatabase()
  ]);

  return <AdminDashboardClient session={session} db={db} />;
}
