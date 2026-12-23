import React from "react";
import type { Metadata } from "next";
import { getCurrentStaffSession } from "@/lib/auth";
import { getStorageModeInfo, readDatabase } from "@/lib/db";
import { getLlmStatusInfo } from "@/lib/llm";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editorial & Administrative Command Center",
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const [session, db] = await Promise.all([
    getCurrentStaffSession(),
    readDatabase()
  ]);
  const storageInfo = getStorageModeInfo();
  const llmInfo = getLlmStatusInfo();

  return (
    <AdminDashboardClient
      session={session}
      db={db}
      storageInfo={storageInfo}
      llmInfo={llmInfo}
    />
  );
}
