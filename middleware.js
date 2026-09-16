import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const AUTH_COOKIE = "cbs_admin_token";
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dev-secret-change-me"
);

// Public API paths/methods that never require auth, even under a protected prefix.
const PUBLIC_EXCEPTIONS = [
  { path: "/api/inquiries", method: "POST" }, // parents submitting a message
  { path: "/api/auth/login", method: "POST" }, // admin login (no session yet)
  { path: "/api/auth/logout", method: "POST" }, // logout is safe without a session
];

// API path prefixes where EVERY method requires an admin session
// (these expose parent-submitted data or signed upload credentials).
const ALWAYS_PROTECTED_PREFIXES = ["/api/inquiries", "/api/upload-signature"];

async function isAuthenticated(req) {
  const token = req.cookies.get("cbs_admin_token")?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, JWT_SECRET);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const method = req.method;

  // Admin UI pages (except the login page itself)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const ok = await isAuthenticated(req);
    if (!ok) {
      const loginUrl = new URL("/admin/login", req.url);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    const alwaysProtected = ALWAYS_PROTECTED_PREFIXES.some((p) =>
      pathname.startsWith(p)
    );
    const exempt = PUBLIC_EXCEPTIONS.some(
      (e) => pathname.startsWith(e.path) && e.method === method
    );
    const mutating = ["POST", "PUT", "PATCH", "DELETE"].includes(method);

    const needsAuth = exempt ? false : alwaysProtected || mutating;

    if (needsAuth) {
      const ok = await isAuthenticated(req);
      if (!ok) {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
