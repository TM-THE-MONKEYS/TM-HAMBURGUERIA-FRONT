"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import {
  criarConta,
  fetchAuthMe,
  loginJson,
  logoutClientSession,
  persistSessionFromLoginResponse,
  persistUserIdAfterRegister,
  refreshAccessToken,
  type CriarContaInput,
} from "@/lib/api/services/auth"
import {
  getStoredAccessToken,
  getStoredRefreshToken,
  getStoredUserId,
} from "@/lib/api/storage"
import { isApiUrlConfigured } from "@/lib/api/config"

export type DeliveryAuthContextValue = {
  /** Hidratação do sessionStorage concluída (evita flash “deslogado”). */
  isReady: boolean
  isApiConfigured: boolean
  accessToken: string | null
  refreshToken: string | null
  userId: number | null
  isAuthenticated: boolean
  /** `GET /auth/me` retornou `admin: true` para o token atual. */
  isApiAdmin: boolean
  /** Consulta a `/auth/me` em andamento (com token). */
  isApiAdminLoading: boolean
  login: (email: string, senha: string) => Promise<void>
  register: (input: CriarContaInput) => Promise<void>
  logout: () => void
  refreshSession: () => Promise<void>
}

const DeliveryAuthContext = createContext<DeliveryAuthContextValue | null>(null)

function readSessionFromBrowser() {
  return {
    accessToken: getStoredAccessToken(),
    refreshToken: getStoredRefreshToken(),
    userId: getStoredUserId(),
  }
}

export function DeliveryAuthProvider({ children }: { children: ReactNode }) {
  const [isReady, setIsReady] = useState(false)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [refreshToken, setRefreshToken] = useState<string | null>(null)
  const [userId, setUserId] = useState<number | null>(null)
  const [isApiAdmin, setIsApiAdmin] = useState(false)
  const [isApiAdminLoading, setIsApiAdminLoading] = useState(false)

  const syncApiAdmin = useCallback(async (token: string | null) => {
    if (!isApiUrlConfigured()) {
      setIsApiAdmin(false)
      setIsApiAdminLoading(false)
      return
    }
    if (!token) {
      setIsApiAdmin(false)
      setIsApiAdminLoading(false)
      return
    }
    setIsApiAdminLoading(true)
    try {
      const me = await fetchAuthMe(token)
      setIsApiAdmin(Boolean(me.admin))
    } catch {
      setIsApiAdmin(false)
    } finally {
      setIsApiAdminLoading(false)
    }
  }, [])

  useEffect(() => {
    const s = readSessionFromBrowser()
    setAccessToken(s.accessToken)
    setRefreshToken(s.refreshToken)
    setUserId(s.userId)
    setIsReady(true)
  }, [])

  useEffect(() => {
    if (!isReady) return
    void syncApiAdmin(accessToken)
  }, [isReady, accessToken, syncApiAdmin])

  const login = useCallback(async (email: string, senha: string) => {
    const data = await loginJson({ email, senha })
    const id = persistSessionFromLoginResponse(data)
    setAccessToken(getStoredAccessToken())
    setRefreshToken(getStoredRefreshToken())
    setUserId(id)
  }, [])

  const register = useCallback(async (input: CriarContaInput) => {
    const res = await criarConta(input)
    persistUserIdAfterRegister(res.usuario.id)
    setUserId(res.usuario.id)
  }, [])

  const logout = useCallback(() => {
    logoutClientSession()
    setAccessToken(null)
    setRefreshToken(null)
    setUserId(null)
    setIsApiAdmin(false)
    setIsApiAdminLoading(false)
  }, [])

  const refreshSession = useCallback(async () => {
    const token = await refreshAccessToken()
    setAccessToken(token)
    setRefreshToken(getStoredRefreshToken())
    setUserId(getStoredUserId())
  }, [])

  const value = useMemo<DeliveryAuthContextValue>(
    () => ({
      isReady,
      isApiConfigured: isApiUrlConfigured(),
      accessToken,
      refreshToken,
      userId,
      isAuthenticated: Boolean(accessToken),
      isApiAdmin,
      isApiAdminLoading,
      login,
      register,
      logout,
      refreshSession,
    }),
    [
      isReady,
      accessToken,
      refreshToken,
      userId,
      isApiAdmin,
      isApiAdminLoading,
      login,
      register,
      logout,
      refreshSession,
    ],
  )

  return <DeliveryAuthContext.Provider value={value}>{children}</DeliveryAuthContext.Provider>
}

export function useDeliveryAuth(): DeliveryAuthContextValue {
  const ctx = useContext(DeliveryAuthContext)
  if (!ctx) {
    throw new Error("useDeliveryAuth deve ser usado dentro de DeliveryAuthProvider")
  }
  return ctx
}
