import { NextResponse, type NextRequest } from "next/server";

const REFRESH_COOKIE = "rt";

const USER_SIGNIN = "/signin";
const ADMIN_SIGNIN = "/admin/signin";
const AUTH_PAGES = ["/signin", "/signup", "/verify-otp"];

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasSession = req.cookies.has(REFRESH_COOKIE);

  const isAdminPath = pathname.startsWith("/admin");
  const isAdminSignin = pathname === ADMIN_SIGNIN;

  // Admin signin page bina cookie ke bhi reachable (abhi banाया nahi)
  // par logged-in user ko yahan se hata do
  if (isAdminSignin) {
    return hasSession
      ? NextResponse.redirect(new URL("/dashboard", req.url))
      : NextResponse.next();
  }

  // 1. Logged in + (user) auth page → dashboard
  if (hasSession && AUTH_PAGES.some((p) => pathname.startsWith(p))) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // 2. Logged out + protected page → sahi signin
  const isProtected = pathname.startsWith("/dashboard") || isAdminPath;
  if (!hasSession && isProtected) {
    const target = isAdminPath ? ADMIN_SIGNIN : USER_SIGNIN;
    return NextResponse.redirect(new URL(target, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/signin", "/signup", "/verify-otp"],
};