import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const COOKIE_NAME = "pedigree_session";

async function hmac(message: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message));
  return btoa(String.fromCharCode(...new Uint8Array(signature)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

async function isValidSession(value: string | undefined) {
  if (!value) return false;
  const secret = process.env.PEDIGREE_SESSION_SECRET || process.env.PEDIGREE_SITE_PASSWORD;
  if (!secret) return false;

  const [exp, sig] = value.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;

  const expected = await hmac(exp, secret);
  return expected === sig;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isPublic =
    pathname === "/access" ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api/logout") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    PUBLIC_FILE.test(pathname);

  if (isPublic) return NextResponse.next();

  const ok = await isValidSession(req.cookies.get(COOKIE_NAME)?.value);
  if (ok) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = "/access";
  url.searchParams.set("from", pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"]
};
