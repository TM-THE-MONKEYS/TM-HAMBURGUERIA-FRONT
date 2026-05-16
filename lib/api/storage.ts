const ACCESS = "tmb_delivery_access_token"
const REFRESH = "tmb_delivery_refresh_token"
const USER_ID = "tmb_delivery_user_id"

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof sessionStorage !== "undefined"
}

export function getStoredAccessToken(): string | null {
  if (!canUseStorage()) return null
  return sessionStorage.getItem(ACCESS)
}

export function getStoredRefreshToken(): string | null {
  if (!canUseStorage()) return null
  return sessionStorage.getItem(REFRESH)
}

/** ID cacheado após login/cadastro (fallback se `sub` do JWT não for numérico). */
export function getStoredUserId(): number | null {
  if (!canUseStorage()) return null
  const raw = sessionStorage.getItem(USER_ID)
  if (!raw) return null
  const n = parseInt(raw, 10)
  return Number.isFinite(n) ? n : null
}

export function setStoredUserIdOnly(id: number): void {
  if (!canUseStorage()) return
  sessionStorage.setItem(USER_ID, String(id))
}

export function setStoredSession(access: string, refresh: string | null, userId: number | null): void {
  if (!canUseStorage()) return
  sessionStorage.setItem(ACCESS, access)
  if (refresh) sessionStorage.setItem(REFRESH, refresh)
  else sessionStorage.removeItem(REFRESH)
  if (userId != null) sessionStorage.setItem(USER_ID, String(userId))
  else sessionStorage.removeItem(USER_ID)
}

export function clearStoredSession(): void {
  if (!canUseStorage()) return
  sessionStorage.removeItem(ACCESS)
  sessionStorage.removeItem(REFRESH)
  sessionStorage.removeItem(USER_ID)
}
