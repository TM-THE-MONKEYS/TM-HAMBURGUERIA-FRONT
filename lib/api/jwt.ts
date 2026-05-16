/**
 * Decodifica payload do JWT (sem validar assinatura) para obter `sub` como id de usuário.
 * O backend deve colocar o id do usuário em `sub` (número ou string numérica).
 */
export function getUserIdFromAccessToken(token: string): number | null {
  try {
    const parts = token.split(".")
    if (parts.length < 2) return null
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/")
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
    const json = JSON.parse(atob(padded)) as { sub?: unknown }
    const sub = json.sub
    if (typeof sub === "number" && Number.isFinite(sub)) return sub
    if (typeof sub === "string") {
      const n = parseInt(sub, 10)
      return Number.isFinite(n) ? n : null
    }
    return null
  } catch {
    return null
  }
}
