import type { NextRequest } from "next/server";
import { REFRESH_COOKIE, forwardToBackend } from "@/lib/server/backend";

// Express /logout has requireAuth, so both the Bearer token and the rt cookie are forwarded.
export async function POST(req: NextRequest) {
  const res = await forwardToBackend(req, "/api/user/logout", {
    withRefreshCookie: true,
    withAuthHeader: true,
  });

  // Clear the cookie on our domain even if Express failed
  res.cookies.delete(REFRESH_COOKIE);
  return res;
}