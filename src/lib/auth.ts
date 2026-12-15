import "server-only";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const COOKIE = "pixorama_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days, matches the JWT's own expiry below

function secret(): string {
  const s = process.env.JWT_SECRET;
  if (!s) throw new Error("JWT_SECRET is not set");
  return s;
}

export async function createSession() {
  const token = jwt.sign({ role: "editor" }, secret(), { expiresIn: MAX_AGE });
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function isAuthed(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  try {
    jwt.verify(token, secret(), { algorithms: ["HS256"] });
    return true;
  } catch {
    return false;
  }
}
