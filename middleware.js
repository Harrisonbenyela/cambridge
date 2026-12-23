import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const AUTH_COOKIE = "cbs_admin_token";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) return null;
  return new TextEncoder().encode(secret);
}

const PUBLIC_EXCEPTIONS = [
  { path: "/api/inquiries", method: "POST" },
  { path: "/api/auth/login", method: "POST" },
  { path: "/api/auth/logout", method: "POST" },
];

const ALWAYS_PROTECTED_PREFIXES = ["/api/inquiries", "/api/upload-signature"];

async function isAuthenticated(req) {
  const secret = getJwtSecret();
  if (!secret) return false;
  const token = req.cookies.get(AUTH_COOKIE)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const method = req.method;

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const ok = await isAuthenticated(req);
    if (!ok) {
      return NextResponse.redirect(new URL("/admin/login", req.url));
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