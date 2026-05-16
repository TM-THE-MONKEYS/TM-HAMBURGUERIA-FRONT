"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { listarPedidos, visualizarPedido } from "@/lib/api/services/pedidos"
import { ApiError } from "@/lib/api/errors"
import type { PedidoResumoApi } from "@/lib/api/types"

const STATUS_OPTIONS = ["", "PENDENTE", "CONCLUIDO", "CANCELADO"] as const

function formatBrl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function MeusPedidosView() {
  const { isReady, isAuthenticated, logout, refreshSession } = useDeliveryAuth()
  const [pedidos, setPedidos] = useState<PedidoResumoApi[]>([])
  const [loading, setLoading] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>("")
  const [textFilter, setTextFilter] = useState("")
  const [detail, setDetail] = useState<PedidoResumoApi | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const data = await listarPedidos()
      setPedidos(Array.isArray(data) ? data : [])
    } catch (e) {
      const msg = e instanceof ApiError ? e.detail : "Erro ao listar pedidos"
      toast.error(msg)
      if (e instanceof ApiError && e.status === 401) toast.error("Sessão expirada")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!isReady || !isAuthenticated) return
    void load()
  }, [isReady, isAuthenticated, load])

  const filtrados = useMemo(() => {
    const t = textFilter.trim().toLowerCase()
    return pedidos.filter((p) => {
      if (statusFilter && p.status !== statusFilter) return false
      if (!t) return true
      const names = p.itens.map((i) => i.produto?.nome ?? "").join(" ").toLowerCase()
      return String(p.id).includes(t) || names.includes(t) || p.status.toLowerCase().includes(t)
    })
  }, [pedidos, statusFilter, textFilter])

  async function openDetail(p: PedidoResumoApi) {
    setDetail(p)
    setDetailLoading(true)
    try {
      const d = await visualizarPedido(p.id)
      setDetail(d)
    } catch (e) {
      const msg = e instanceof ApiError ? e.detail : "Erro ao carregar pedido"
      toast.error(msg)
    } finally {
      setDetailLoading(false)
    }
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm text-primary hover:underline">
            ← Voltar ao início
          </Link>
          <h1 className="mt-6 text-4xl font-black text-primary tracking-tight">Meus pedidos</h1>
          <p className="mt-2 text-muted-foreground">
            Dados de <code className="text-xs">GET /pedidos/listar</code> com filtros no navegador.
          </p>

          {!isReady && <p className="mt-8 text-muted-foreground">Carregando…</p>}

          {isReady && !isAuthenticated && (
            <div className="mt-8 rounded-xl border border-border bg-card p-6">
              <p className="text-foreground">Faça login para ver seus pedidos.</p>
              <Link href="/login" className="mt-4 inline-block font-bold text-primary hover:underline">
                Ir para login
              </Link>
            </div>
          )}

          {isReady && isAuthenticated && (
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void refreshSession().then(() => toast.success("Token atualizado"))
                  }}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
                >
                  Renovar token
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout()
                    toast.message("Você saiu da conta")
                  }}
                  className="rounded-lg border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive/10"
                >
                  Sair
                </button>
                <button
                  type="button"
                  onClick={() => void load()}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
                >
                  Atualizar lista
                </button>
              </div>

              <div className="grid gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm">
                  <span className="font-semibold text-muted-foreground">Status</span>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-input bg-background px-3 py-2 text-foreground"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s || "all"} value={s}>
                        {s === "" ? "Todos" : s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-sm">
                  <span className="font-semibold text-muted-foreground">Buscar</span>
                  <input
                    value={textFilter}
                    onChange={(e) => setTextFilter(e.target.value)}
                    placeholder="Nº do pedido ou nome do produto"
                    className="rounded-lg border border-input bg-background px-3 py-2 text-foreground"
                  />
                </label>
              </div>

              {loading ? (
                <p className="text-muted-foreground">Carregando pedidos…</p>
              ) : filtrados.length === 0 ? (
                <p className="text-muted-foreground">Nenhum pedido encontrado.</p>
              ) : (
                <ul className="space-y-4">
                  {filtrados.map((p) => (
                    <li key={p.id} className="rounded-xl border border-border bg-card p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="font-black text-foreground">Pedido #{p.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {p.status} · {formatBrl(p.preco)}
                          </p>
                          <ul className="mt-2 text-sm text-foreground/90">
                            {p.itens.map((it) => (
                              <li key={it.id}>
                                {it.quantidade}× {it.produto?.nome ?? "—"}{" "}
                                {it.ingredientes_removidos?.length ? (
                                  <span className="text-xs text-amber-700 dark:text-amber-400">
                                    (sem {it.ingredientes_removidos.map((x) => x.nome).join(", ")})
                                  </span>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <button
                          type="button"
                          className="rounded-lg border border-primary/40 px-3 py-1.5 text-sm font-bold text-primary hover:bg-primary/10"
                          onClick={() => void openDetail(p)}
                        >
                          Detalhes
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </main>

      {detail && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal
          onClick={() => setDetail(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-xl font-black text-foreground">Pedido #{detail.id}</h2>
              <button
                type="button"
                className="rounded-lg px-2 py-1 text-sm text-muted-foreground hover:bg-muted"
                onClick={() => setDetail(null)}
              >
                Fechar
              </button>
            </div>
            {detailLoading ? (
              <p className="mt-4 text-sm text-muted-foreground">Carregando…</p>
            ) : (
              <>
                <p className="mt-2 text-sm text-muted-foreground">
                  {detail.status} · Total {formatBrl(detail.preco)}
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {detail.itens.map((it) => (
                    <li key={it.id} className="rounded-lg border border-border bg-background/40 p-3">
                      <p className="font-bold">
                        {it.quantidade}× {it.produto?.nome}
                      </p>
                      <p className="text-xs text-muted-foreground">{formatBrl(it.preco_unitario)} un.</p>
                      {it.ingredientes_removidos?.length ? (
                        <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">
                          Sem: {it.ingredientes_removidos.map((x) => x.nome).join(", ")}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
      <Footer />
    </>
  )
}
