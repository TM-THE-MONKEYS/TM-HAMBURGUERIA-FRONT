import { createHmac, timingSafeEqual } from "crypto"

const COOKIE = "tmb_admin_session"

export function getAdminCookieName() {
  return COOKIE
}

/** Token = base64url(payload).hmac — payload JSON { exp: number } */
export function createAdminSessionToken(secret: string, maxAgeMs = 7 * 24 * 60 * 60 * 1000): string {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + maxAgeMs }), "utf8").toString("base64url")
  const sig = createHmac("sha256", secret).update(payload).digest("base64url")
  return `${payload}.${sig}`
}

export function verifyAdminSessionToken(token: string | undefined, secret: string | undefined): boolean {
  if (!token || !secret) return false
  const parts = token.split(".")
  if (parts.length !== 2) return false
  const [payload, sig] = parts
  const expected = createHmac("sha256", secret).update(payload).digest("base64url")
  try {
    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return false
    }
  } catch {
    return false
  }
  try {
    const json = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp?: number }
    return typeof json.exp === "number" && json.exp > Date.now()
  } catch {
    return false
  }
}
