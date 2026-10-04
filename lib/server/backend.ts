// Server-only helper for Next.js route handlers.
// Forwards a request to Express and relays Express's Set-Cookie (refresh token "rt")
// so the cookie lands on the Next.js (Vercel) domain as a first-party cookie.
import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL; // e.g. https://api.example.com (no trailing slash)
export const REFRESH_COOKIE = "rt"; // must match REFRESH_COOKIE in Express config/tokens

type ForwardOptions = {
  body?: unknown;
  withRefreshCookie?: boolean; // send browser's rt cookie to Express
  withAuthHeader?: boolean; // send browser's Authorization header to Express
};

export async function forwardToBackend(req: NextRequest, path: string, opts: ForwardOptions = {}) {
  if (!API_BASE_URL) {
    return NextResponse.json({ error: "SERVER_MISCONFIGURED" }, { status: 500 });
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };

  // Real device info for your sessions list (otherwise Express sees Vercel's server)
  const userAgent = req.headers.get("user-agent");
  if (userAgent) headers["User-Agent"] = userAgent;
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) headers["X-Forwarded-For"] = forwardedFor;

  if (opts.withRefreshCookie) {
    // Only forward rt, not every cookie on the domain (GA etc.)
    const rt = req.cookies.get(REFRESH_COOKIE)?.value;
    if (rt) headers.Cookie = `${REFRESH_COOKIE}=${rt}`;
  }

  if (opts.withAuthHeader) {
    const auth = req.headers.get("authorization");
    if (auth) headers.Authorization = auth;
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(opts.body ?? {}),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ error: "BACKEND_UNREACHABLE" }, { status: 502 });
  }

  const data = await upstream.json().catch(() => ({}));
  const res = NextResponse.json(data, { status: upstream.status });

  for (const cookie of upstream.headers.getSetCookie()) {
    res.headers.append("Set-Cookie", cookie);
  }
  return res;
}