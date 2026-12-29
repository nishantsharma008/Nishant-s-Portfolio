import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const COOKIE_NAME = "portfolio_visitor_id";
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function POST(request: Request) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    return NextResponse.json(
      { error: "Counter is not configured" },
      { status: 503 }
    );
  }

  const origin = request.headers.get("origin");

  if (origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const cookieHeader = request.headers.get("cookie") ?? "";
  const existingId = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);

  const visitorId =
    existingId && UUID_PATTERN.test(existingId) ? existingId : randomUUID();

  try {
    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/register_portfolio_visitor`,
      {
        method: "POST",
        headers: {
          apikey: secretKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ p_visitor_id: visitorId }),
        cache: "no-store",
      }
    );

    if (!response.ok) throw new Error("Database request failed");

    const count: unknown = await response.json();

    if (
      typeof count !== "number" ||
      !Number.isSafeInteger(count) ||
      count < 0
    ) {
      throw new Error("Invalid database response");
    }

    const result = NextResponse.json(
      { count },
      { headers: { "Cache-Control": "no-store" } }
    );

    result.cookies.set(COOKIE_NAME, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
    });

    return result;
  } catch {
    return NextResponse.json(
      { error: "Counter unavailable" },
      { status: 503 }
    );
  }
}