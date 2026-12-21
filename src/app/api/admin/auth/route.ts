import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createOwnerSessionToken,
  getOwnerPassword,
  isOwnerAuthenticated,
} from "@/lib/stock";

export async function GET() {
  const authenticated = await isOwnerAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { password?: string };
    const expected = getOwnerPassword();
    if (!body.password || body.password !== expected) {
      return NextResponse.json(
        { success: false, message: "Invalid owner password." },
        { status: 401 }
      );
    }

    const token = createOwnerSessionToken();
    const res = NextResponse.json({ success: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
