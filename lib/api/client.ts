import { requirePublicApiUrl } from "@/lib/api/config"
import { ApiError, formatFastApiDetail } from "@/lib/api/errors"
import type { FastApiErrorBody } from "@/lib/api/types"
import { getStoredAccessToken } from "@/lib/api/storage"

export type ApiRequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  /** Corpo JSON (objeto serializado). */
  body?: unknown
  /** Se true, envia Authorization: Bearer com token do armazenamento (client). */
  auth?: boolean
  /** Token explícito (sobrescreve armazenamento). */
  accessToken?: string | null
}

/**
 * Chamada à API do backend (browser ou server com token explícito).
 * Em rotas de servidor sem `accessToken`, use `auth: false` ou passe o token manualmente.
 */
export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = false, accessToken: tokenOverride } = options
  const base = requirePublicApiUrl()
  const url = `${base}${path.startsWith("/") ? path : `/${path}`}`

  const headers: Record<string, string> = {
    Accept: "application/json",
  }

  let payload: string | undefined
  if (body !== undefined) {
    headers["Content-Type"] = "application/json"
    payload = JSON.stringify(body)
  }

  const bearer = tokenOverride ?? (auth ? getStoredAccessToken() : null)
  if (auth) {
    if (!bearer) {
      throw new ApiError(401, "Sessão expirada ou não autenticado. Faça login novamente.")
    }
    headers.Authorization = `Bearer ${bearer}`
  }

  const res = await fetch(url, {
    method,
    headers,
    body: payload,
    cache: "no-store",
  })

  const text = await res.text()
  let json: unknown = {}
  if (text) {
    try {
      json = JSON.parse(text) as unknown
    } catch {
      json = { detail: text || res.statusText }
    }
  }

  if (!res.ok) {
    const detail = formatFastApiDetail(json as FastApiErrorBody)
    throw new ApiError(res.status, detail)
  }

  return json as T
}
