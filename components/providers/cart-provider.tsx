"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { toast } from "sonner"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { useLoginModal } from "@/components/providers/login-modal-provider"
import { ApiError } from "@/lib/api/errors"
import { extractPedidoIdFromCriarPedidoResponse } from "@/lib/api/pedidos-parse"
import { adicionarItemPedido, criarPedido } from "@/lib/api/services/pedidos"
import type { CardapioProduto } from "@/lib/api/types"

export type CartLine = {
  id: string
  produto_id: number
  nome: string
  quantidade: number
  preco_unitario: number
  ingredientes_remover: number[]
  removidosLabels: string[]
}

function lineMergeKey(produtoId: number, remover: number[]) {
  return `${produtoId}:${[...remover].sort((a, b) => a - b).join(",")}`
}

function newLineId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID()
  return `line_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

type CartContextValue = {
  lines: CartLine[]
  itemCount: number
  subtotal: number
  isCheckoutLoading: boolean
  isOpen: boolean
  setOpen: (open: boolean) => void
  addCardapioItem: (input: {
    produto: CardapioProduto
    quantidade: number
    ingredientes_remover: number[]
  }) => void
  removeLine: (id: string) => void
  setQuantity: (id: string, quantidade: number) => void
  clearCart: () => void
  checkout: () => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isApiConfigured, logout } = useDeliveryAuth()
  const { openLogin } = useLoginModal()
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setOpen] = useState(false)
  const [isCheckoutLoading, setCheckoutLoading] = useState(false)

  const addCardapioItem = useCallback(
    (input: { produto: CardapioProduto; quantidade: number; ingredientes_remover: number[] }) => {
      const { produto, quantidade } = input
      const ingredientes_remover = [...new Set(input.ingredientes_remover)]
      const idSet = new Set(produto.ingredientes.map((i) => i.id))
      const validRemover = ingredientes_remover.filter((id) => idSet.has(id))
      const removidosLabels = produto.ingredientes
        .filter((i) => validRemover.includes(i.id))
        .map((i) => i.nome)
      const q = Math.max(1, Math.min(99, Math.floor(quantidade)))

      setLines((prev) => {
        const key = lineMergeKey(produto.id, validRemover)
        const idx = prev.findIndex((l) => lineMergeKey(l.produto_id, l.ingredientes_remover) === key)
        if (idx >= 0) {
          const next = [...prev]
          const cur = next[idx]!
          next[idx] = { ...cur, quantidade: Math.min(99, cur.quantidade + q) }
          return next
        }
        return [
          ...prev,
          {
            id: newLineId(),
            produto_id: produto.id,
            nome: produto.nome,
            quantidade: q,
            preco_unitario: produto.preco,
            ingredientes_remover: validRemover,
            removidosLabels,
          },
        ]
      })
      setOpen(true)
      toast.success(`${produto.nome} adicionado ao carrinho`)
    },
    [],
  )

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const setQuantity = useCallback((id: string, quantidade: number) => {
    const q = Math.max(1, Math.min(99, Math.floor(quantidade)))
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, quantidade: q } : l)))
  }, [])

  const clearCart = useCallback(() => setLines([]), [])

  const itemCount = useMemo(() => lines.reduce((acc, l) => acc + l.quantidade, 0), [lines])
  const subtotal = useMemo(
    () => lines.reduce((acc, l) => acc + l.quantidade * l.preco_unitario, 0),
    [lines],
  )

  const runCheckout = useCallback(async () => {
    if (!isApiConfigured) {
      toast.error("Configure NEXT_PUBLIC_API_URL no .env.local")
      return
    }
    if (lines.length === 0) {
      toast.message("Carrinho vazio")
      return
    }

    setCheckoutLoading(true)
    try {
      const criado = await criarPedido()
      const pedidoId = extractPedidoIdFromCriarPedidoResponse(criado)
      if (pedidoId == null) {
        throw new Error(`Resposta sem ID de pedido: ${JSON.stringify(criado)}`)
      }
      for (const line of lines) {
        await adicionarItemPedido(pedidoId, {
          produto_id: line.produto_id,
          quantidade: line.quantidade,
          ingredientes_remover: line.ingredientes_remover,
        })
      }
      clearCart()
      setOpen(false)
      toast.success(`Pedido #${pedidoId} enviado. Veja em Meus pedidos.`, {
        duration: 6000,
      })
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        logout()
        toast.error("Sessão expirada ou token inválido. Faça login novamente.")
        openLogin()
        return
      }
      const msg = err instanceof ApiError ? err.detail : err instanceof Error ? err.message : "Falha no checkout"
      toast.error(msg)
    } finally {
      setCheckoutLoading(false)
    }
  }, [isApiConfigured, lines, clearCart, logout, openLogin])

  const runCheckoutRef = useRef(runCheckout)
  runCheckoutRef.current = runCheckout

  const checkout = useCallback(async () => {
    if (!isApiConfigured) {
      toast.error("Configure NEXT_PUBLIC_API_URL no .env.local")
      return
    }
    if (lines.length === 0) {
      toast.message("Carrinho vazio")
      return
    }
    if (!isAuthenticated) {
      openLogin({ onLoggedIn: () => runCheckoutRef.current() })
      return
    }
    await runCheckout()
  }, [isApiConfigured, lines.length, isAuthenticated, openLogin, runCheckout])

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount,
      subtotal,
      isCheckoutLoading,
      isOpen,
      setOpen,
      addCardapioItem,
      removeLine,
      setQuantity,
      clearCart,
      checkout,
    }),
    [
      lines,
      itemCount,
      subtotal,
      isCheckoutLoading,
      isOpen,
      addCardapioItem,
      removeLine,
      setQuantity,
      clearCart,
      checkout,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart deve estar dentro de CartProvider")
  return ctx
}
