import type { LoginFormResponse, LoginJsonResponse } from "@/lib/api/types"

/** Unifica resposta de login JSON vs login-form (README integração API). */
export function getBearerTokenFromLoginResponse(data: LoginJsonResponse | LoginFormResponse): string {
  if ("token" in data && data.token) return data.token
  if ("access_token" in data && data.access_token) return data.access_token
  throw new Error("Resposta de login sem token")
}
