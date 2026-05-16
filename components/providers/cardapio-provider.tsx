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
import { isApiUrlConfigured } from "@/lib/api/config"
import { ApiError } from "@/lib/api/errors"
import { fetchCardapio } from "@/lib/api/services/cardapio"
import type { CardapioProduto } from "@/lib/api/types"

type CardapioContextValue = {
  produtos: CardapioProduto[]
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

const CardapioContext = createContext<CardapioContextValue | null>(null)

export function CardapioProvider({ children }: { children: ReactNode }) {
  const [produtos, setProdutos] = useState<CardapioProduto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    if (!isApiUrlConfigured()) {
      setProdutos([])
      setError("Configure NEXT_PUBLIC_API_URL no .env.local")
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const list = await fetchCardapio()
      setProdutos(Array.isArray(list) ? list : [])
    } catch (e) {
      const msg = e instanceof ApiError ? e.detail : e instanceof Error ? e.message : "Erro ao carregar cardápio"
      setError(msg)
      setProdutos([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refetch()
  }, [refetch])

  const value = useMemo<CardapioContextValue>(
    () => ({ produtos, loading, error, refetch }),
    [produtos, loading, error, refetch],
  )

  return <CardapioContext.Provider value={value}>{children}</CardapioContext.Provider>
}

export function useCardapio(): CardapioContextValue {
  const ctx = useContext(CardapioContext)
  if (!ctx) throw new Error("useCardapio deve estar dentro de CardapioProvider")
  return ctx
}
