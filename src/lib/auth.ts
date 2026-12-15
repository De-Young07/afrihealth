import { cookies } from "next/headers";
import crypto from "crypto";
import {
  canTransitionWorkflow,
  ROLE_METADATA,
  StaffSession,
  WORKFLOW_STAGE_LABELS
} from "./rbac";

export { canTransitionWorkflow, ROLE_METADATA, WORKFLOW_STAGE_LABELS };
export type { StaffSession };

const SESSION_COOKIE_NAME = "ahw_staff_session";
const SESSION_SECRET = process.env.AHW_SESSION_SECRET || "afrihealthwatch-v1-local-hmac-secret-2026";

function signPayload(payloadB64: string): string {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payloadB64).digest("hex");
}

export function encodeSessionToken(session: StaffSession): string {
  const payloadB64 = Buffer.from(JSON.stringify(session), "utf-8").toString("base64url");
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function decodeSessionToken(token: string | undefined): StaffSession | null {
  if (!token || !token.includes(".")) return null;
  const [payloadB64, signature] = token.split(".");
  if (!payloadB64 || !signature) return null;
  const expected = signPayload(payloadB64);
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf-8")) as StaffSession;
    return parsed;
  } catch {
    return null;
  }
}

export async function getCurrentStaffSession(): Promise<StaffSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return decodeSessionToken(token);
}

export const SESSION_COOKIE_CONFIG = {
  name: SESSION_COOKIE_NAME,
  options: {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 12 // 12 hours
  }
};
