import { NextResponse, type NextRequest } from "next/server";
import { REFRESH_COOKIE, forwardToBackend } from "@/lib/server/backend";

// Browser → Next (reads rt cookie) → Express /api/user/refresh
export async function POST(req: NextRequest) {
  // Logged-out visitor: don't bother Express
  if (!req.cookies.has(REFRESH_COOKIE)) {
    return NextResponse.json({ error: "NO_REFRESH_TOKEN" }, { status: 401 });
  }

  const res = await forwardToBackend(req, "/app/user/refresh", { withRefreshCookie: true });

  // Invalid/expired/reused token: make sure the cookie is gone so /dashboard stops letting them in
  if (res.status === 401) res.cookies.delete(REFRESH_COOKIE);
  return res;
}