import { apiRequest } from "@/lib/api/client"
import type { AuthMeResponse, CriarContaResponse, LoginJsonResponse, RefreshTokenResponse } from "@/lib/api/types"
import { getBearerTokenFromLoginResponse } from "@/lib/api/token"
import { getUserIdFromAccessToken } from "@/lib/api/jwt"
import { clearStoredSession, getStoredRefreshToken, getStoredUserId, setStoredSession, setStoredUserIdOnly } from "@/lib/api/storage"

export type LoginCredentials = { email: string; senha: string }

export type CriarContaInput = {
  nome: string
  email: string
  senha: string
  ativo?: boolean
}

export async function loginJson(credentials: LoginCredentials): Promise<LoginJsonResponse> {
  return apiRequest<LoginJsonResponse>("/auth/login", {
    method: "POST",
    body: { email: credentials.email, senha: credentials.senha },
  })
}

/** Persiste tokens e id de usuário após login bem-sucedido. Usa `sub` do JWT ou id salvo após cadastro. */
export function persistSessionFromLoginResponse(data: LoginJsonResponse): number | null {
  const token = getBearerTokenFromLoginResponse(data)
  const cached = getStoredUserId()
  const fromJwt = getUserIdFromAccessToken(token)
  const userId = fromJwt ?? cached ?? null
  setStoredSession(token, data.refresh_token ?? null, userId)
  return userId
}

export async function criarConta(input: CriarContaInput): Promise<CriarContaResponse> {
  return apiRequest<CriarContaResponse>("/auth/criar_conta", {
    method: "POST",
    body: {
      nome: input.nome,
      email: input.email,
      senha: input.senha,
      ativo: input.ativo ?? true,
    },
  })
}

/** Após cadastro: guarda só o id para facilitar próximo login (README: ainda é preciso login para JWT). */
export function persistUserIdAfterRegister(usuarioId: number): void {
  setStoredUserIdOnly(usuarioId)
}

export async function refreshAccessToken(): Promise<string> {
  const existingRefresh = getStoredRefreshToken()
  const data = await apiRequest<RefreshTokenResponse>("/auth/refresh_token", {
    method: "GET",
    auth: true,
  })
  const token = data.token
  const cached = getStoredUserId()
  const fromJwt = getUserIdFromAccessToken(token)
  const userId = fromJwt ?? cached ?? null
  setStoredSession(token, existingRefresh, userId)
  return token
}

export async function fetchAuthMe(accessToken: string): Promise<AuthMeResponse> {
  return apiRequest<AuthMeResponse>("/auth/me", {
    method: "GET",
    auth: true,
    accessToken,
  })
}

export function logoutClientSession(): void {
  clearStoredSession()
}
