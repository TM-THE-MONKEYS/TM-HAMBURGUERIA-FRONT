"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { adminListPedidos, adminUpdatePedidoStatus } from "@/lib/api/services/admin-hamburgueria"
import { ApiError } from "@/lib/api/errors"
import type { PedidoResumoApi } from "@/lib/api/types"

function formatBrl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function AdminPedidosView() {
  const { isReady, isAuthenticated, isApiAdmin, isApiAdminLoading, isApiConfigured } = useDeliveryAuth()
  const [pedidos, setPedidos] = useState<PedidoResumoApi[]>([])
  const [loading, setLoading] = useState(false)
  const [pedidoStatusFiltro, setPedidoStatusFiltro] = useState("")

  const canUse = isReady && isApiConfigured && isAuthenticated && isApiAdmin

  const loadPedidos = useCallback(async () => {
    const list = await adminListPedidos()
    setPedidos(Array.isArray(list) ? list : [])
  }, [])

  const refresh = useCallback(async () => {
    if (!canUse) return
    setLoading(true)
    try {
      await loadPedidos()
    } catch (e) {
      toast.error(e instanceof ApiError ? e.detail : "Erro ao carregar pedidos")
    } finally {
      setLoading(false)
    }
  }, [canUse, loadPedidos])

  useEffect(() => {
    if (!canUse) return
    void refresh()
  }, [canUse, refresh])

  const pedidosFiltrados = useMemo(() => {
    if (!pedidoStatusFiltro) return pedidos
    return pedidos.filter((p) => p.status === pedidoStatusFiltro)
  }, [pedidos, pedidoStatusFiltro])

  if (!isReady || isApiAdminLoading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background pt-24 pb-16">
          <p className="mx-auto max-w-5xl px-4 text-muted-foreground">Carregando…</p>
        </main>
        <Footer />
      </>
    )
  }

  if (!isApiConfigured) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background pt-24 pb-16">
          <div className="mx-auto max-w-5xl px-4">
            <p className="text-destructive">Configure NEXT_PUBLIC_API_URL.</p>
            <Link href="/" className="mt-4 inline-block text-primary hover:underline">
              Voltar
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (!isAuthenticated || !isApiAdmin) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background pt-24 pb-16">
          <div className="mx-auto max-w-5xl px-4">
            <h1 className="text-2xl font-black text-foreground">Pedidos</h1>
            <p className="mt-2 text-muted-foreground">Área restrita a administradores da API.</p>
            <Link href="/login" className="mt-6 inline-block font-bold text-primary hover:underline">
              Fazer login
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link href="/admin" className="text-sm text-primary hover:underline">
            ← Painel administrativo
          </Link>
          <h1 className="mt-6 text-3xl font-black tracking-tight text-primary md:text-4xl">Pedidos</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Lista de todos os pedidos e alteração de status via <code className="text-xs">GET /admin/pedidos</code> e{" "}
            <code className="text-xs">PUT /admin/pedidos/…/status</code>.
          </p>

          <div className="mt-8 flex flex-wrap items-end gap-4">
            <label className="flex max-w-xs flex-col gap-1 text-sm">
              <span className="font-semibold text-muted-foreground">Filtrar por status</span>
              <select
                value={pedidoStatusFiltro}
                onChange={(e) => setPedidoStatusFiltro(e.target.value)}
                className="rounded-lg border border-input bg-background px-3 py-2"
              >
                <option value="">Todos</option>
                <option value="PENDENTE">PENDENTE</option>
                <option value="CONCLUIDO">CONCLUIDO</option>
                <option value="CANCELADO">CANCELADO</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => void refresh()}
              className="rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
            >
              Atualizar
            </button>
          </div>

          {loading && <p className="mt-6 text-muted-foreground">Carregando…</p>}

          {!loading && pedidosFiltrados.length === 0 && (
            <p className="mt-6 text-muted-foreground">
              {pedidos.length === 0 ? "Nenhum pedido cadastrado ainda." : "Nenhum pedido corresponde ao filtro."}
            </p>
          )}

          {!loading && pedidosFiltrados.length > 0 && (
            <ul className="mt-6 space-y-3">
              {pedidosFiltrados.map((p) => (
                <li key={p.id} className="rounded-xl border border-border bg-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-black">#{p.id}</span>{" "}
                      <span className="text-sm text-muted-foreground">{p.status}</span>
                      <p className="text-sm text-primary">{formatBrl(p.preco)}</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {(["PENDENTE", "CONCLUIDO", "CANCELADO"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={p.status === st}
                          className="rounded-lg border border-border px-2 py-1 text-xs font-bold disabled:opacity-40 hover:border-primary"
                          onClick={() => {
                            void (async () => {
                              try {
                                await adminUpdatePedidoStatus(p.id, st)
                                toast.success(`Status → ${st}`)
                                await loadPedidos()
                              } catch (err) {
                                toast.error(err instanceof ApiError ? err.detail : "Erro")
                              }
                            })()
                          }}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
