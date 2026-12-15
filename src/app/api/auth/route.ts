import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createSession, clearSession } from "@/lib/auth";
import { clientIp, rateLimited } from "@/lib/rate-limit";

const digest = (s: string) => createHash("sha256").update(s).digest();

export async function POST(req: Request) {
  /* No default: without a configured passphrase, nobody can sign in. */
  const expected = process.env.EDITOR_PASSPHRASE;
  if (!expected) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }
  if (rateLimited(`auth:${clientIp(req)}`, 8, 15 * 60_000)) {
    return NextResponse.json({ error: "too_many_attempts" }, { status: 429 });
  }

  const data = await req.json().catch(() => null);
  const pass = String((data as { passphrase?: unknown } | null)?.passphrase ?? "");
  if (!timingSafeEqual(digest(pass), digest(expected))) {
    return NextResponse.json({ error: "invalid_passphrase" }, { status: 401 });
  }

  await createSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
