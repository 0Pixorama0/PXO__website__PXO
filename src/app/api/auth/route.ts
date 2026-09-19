import { NextResponse } from "next/server";
import { EDITOR_PASSPHRASE } from "@/lib/blog";
import { createSession, clearSession } from "@/lib/auth";

export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  const pass = String((data as { passphrase?: unknown } | null)?.passphrase ?? "");

  if (pass.trim().toLowerCase() !== EDITOR_PASSPHRASE) {
    return NextResponse.json({ error: "invalid_passphrase" }, { status: 401 });
  }

  await createSession();
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ ok: true });
}
