import type { NextRequest } from "next/server";
import { forwardToBackend } from "@/lib/server/backend";

// Browser → Next → Express /api/user/verify-otp
// Express sets the rt cookie; forwardToBackend relays it to the browser.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  return forwardToBackend(req, "/app/user/verify-otp", { body });
}