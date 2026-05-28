import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

const COOKIE_NAME = "pedigree_session";
const THIRTY_DAYS = 1000 * 60 * 60 * 24 * 30;

function sign(exp: string, secret: string) {
  return createHmac("sha256", secret).update(exp).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  const { password } = (await request.json().catch(() => ({}))) as { password?: string };
  const expected = process.env.PEDIGREE_SITE_PASSWORD;
  const secret = process.env.PEDIGREE_SESSION_SECRET || expected;

  if (!expected || !secret) {
    return NextResponse.json(
      { ok: false, error: "Access is not configured. Set PEDIGREE_SITE_PASSWORD." },
      { status: 500 }
    );
  }

  if (!password || !safeEqual(password, expected)) {
    return NextResponse.json({ ok: false, error: "Invalid password." }, { status: 401 });
  }

  const exp = String(Date.now() + THIRTY_DAYS);
  const session = `${exp}.${sign(exp, secret)}`;
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, session, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(THIRTY_DAYS / 1000)
  });
  return response;
}
