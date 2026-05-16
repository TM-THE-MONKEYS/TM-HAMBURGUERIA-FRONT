"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import {
  adminCreateIngrediente,
  adminCreateProduto,
  adminDeleteIngrediente,
  adminDeleteProduto,
  adminListCardapio,
  adminListIngredientes,
  adminUpdateProduto,
} from "@/lib/api/services/admin-hamburgueria"
import { ApiError } from "@/lib/api/errors"
import type { CardapioProduto, IngredienteCardapio } from "@/lib/api/types"

type Tab = "ingredientes" | "produtos"

const ING_CATS = ["", "carne", "queijo", "vegetal", "molho", "pao"] as const

function formatBrl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function AdminHamburgueresView() {
  const { isReady, isAuthenticated, isApiAdmin, isApiAdminLoading, isApiConfigured } = useDeliveryAuth()
  const [tab, setTab] = useState<Tab>("produtos")

  const [ingredientes, setIngredientes] = useState<IngredienteCardapio[]>([])
  const [produtos, setProdutos] = useState<CardapioProduto[]>([])
  const [loading, setLoading] = useState(false)

  const [ingNome, setIngNome] = useState("")
  const [ingCat, setIngCat] = useState<string>("")

  const [pNome, setPNome] = useState("")
  const [pDesc, setPDesc] = useState("")
  const [pPreco, setPPreco] = useState("")
  const [pDisp, setPDisp] = useState(true)
  const [pIngIds, setPIngIds] = useState<Set<number>>(new Set())

  const [prodSearch, setProdSearch] = useState("")
  const [prodSóDisponivel, setProdSóDisponivel] = useState(false)

  const canUse = isReady && isApiConfigured && isAuthenticated && isApiAdmin

  const loadIngredientes = useCallback(async () => {
    const list = await adminListIngredientes()
    setIngredientes(Array.isArray(list) ? list : [])
  }, [])

  const loadProdutos = useCallback(async () => {
    const list = await adminListCardapio()
    setProdutos(Array.isArray(list) ? list : [])
  }, [])

  const refreshTab = useCallback(async () => {
    if (!canUse) return
    setLoading(true)
    try {
      if (tab === "ingredientes") await loadIngredientes()
      if (tab === "produtos") {
        await Promise.all([loadProdutos(), loadIngredientes()])
      }
    } catch (e) {
      const msg = e instanceof ApiError ? e.detail : "Erro ao carregar"
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [canUse, tab, loadIngredientes, loadProdutos])

  useEffect(() => {
    if (!canUse) return
    void refreshTab()
  }, [canUse, tab, refreshTab])

  const ingredientesSorted = useMemo(
    () => [...ingredientes].sort((a, b) => (a.categoria ?? "").localeCompare(b.categoria ?? "", "pt-BR") || a.nome.localeCompare(b.nome, "pt-BR")),
    [ingredientes],
  )

  const produtosFiltrados = useMemo(() => {
    const s = prodSearch.trim().toLowerCase()
    return produtos.filter((p) => {
      if (prodSóDisponivel && !p.disponivel) return false
      if (s && !`${p.nome} ${p.descricao ?? ""}`.toLowerCase().includes(s)) return false
      return true
    })
  }, [produtos, prodSearch, prodSóDisponivel])

  async function onCreateIngrediente(e: React.FormEvent) {
    e.preventDefault()
    if (!ingNome.trim()) return
    try {
      await adminCreateIngrediente({
        nome: ingNome.trim(),
        categoria: ingCat.trim() || null,
      })
      toast.success("Ingrediente criado")
      setIngNome("")
      setIngCat("")
      await loadIngredientes()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Falha ao criar")
    }
  }

  async function onCreateProduto(e: React.FormEvent) {
    e.preventDefault()
    const preco = Number.parseFloat(pPreco.replace(",", "."))
    if (!pNome.trim() || Number.isNaN(preco) || preco < 0) {
      toast.error("Informe nome e preço válidos")
      return
    }
    try {
      await adminCreateProduto({
        nome: pNome.trim(),
        descricao: pDesc.trim() || null,
        preco,
        disponivel: pDisp,
        ingrediente_ids: [...pIngIds],
      })
      toast.success("Hambúrguer criado no cardápio")
      setPNome("")
      setPDesc("")
      setPPreco("")
      setPDisp(true)
      setPIngIds(new Set())
      await loadProdutos()
    } catch (err) {
      toast.error(err instanceof ApiError ? err.detail : "Falha ao criar produto")
    }
  }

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
            <h1 className="text-2xl font-black text-foreground">Cardápio API</h1>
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
          <p className="mt-1">
            <Link href="/" className="text-xs text-muted-foreground hover:text-foreground hover:underline">
              Ir ao site
            </Link>
          </p>
          <h1 className="mt-6 text-3xl font-black tracking-tight text-primary md:text-4xl">Cardápio API</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Ingredientes e hambúrgueres via rotas <code className="text-xs">/admin/ingredientes</code> e{" "}
            <code className="text-xs">/admin/cardapio</code>.
          </p>

          <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4">
            {(
              [
                ["produtos", "Hambúrgueres"],
                ["ingredientes", "Ingredientes"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                  tab === id ? "bg-primary text-primary-foreground" : "border border-border bg-card hover:border-primary"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => void refreshTab()}
              className="ml-auto rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:border-primary"
            >
              Atualizar
            </button>
          </div>

          {loading && <p className="mt-6 text-muted-foreground">Carregando…</p>}

          {tab === "ingredientes" && !loading && (
            <div className="mt-8 space-y-8">
              <form onSubmit={onCreateIngrediente} className="rounded-2xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-lg font-black text-foreground">Novo ingrediente</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-semibold">Nome</span>
                    <input
                      required
                      value={ingNome}
                      onChange={(e) => setIngNome(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-semibold">Categoria (opcional)</span>
                    <select
                      value={ingCat}
                      onChange={(e) => setIngCat(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    >
                      {ING_CATS.map((c) => (
                        <option key={c || "none"} value={c}>
                          {c === "" ? "(nenhuma)" : c}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <button type="submit" className="rounded-xl bg-primary px-6 py-2.5 text-sm font-black text-primary-foreground">
                  Salvar ingrediente
                </button>
              </form>

              <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
                {ingredientesSorted.map((ing) => (
                  <li key={ing.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                    <div>
                      <span className="font-bold text-foreground">{ing.nome}</span>
                      {ing.categoria ? (
                        <span className="ml-2 text-xs text-muted-foreground">{ing.categoria}</span>
                      ) : null}
                      <span className="ml-2 text-xs text-muted-foreground">id {ing.id}</span>
                    </div>
                    <button
                      type="button"
                      className="text-sm font-semibold text-destructive hover:underline"
                      onClick={() => {
                        if (!confirm(`Excluir ingrediente "${ing.nome}"?`)) return
                        void (async () => {
                          try {
                            await adminDeleteIngrediente(ing.id)
                            toast.success("Removido")
                            await loadIngredientes()
                          } catch (err) {
                            toast.error(err instanceof ApiError ? err.detail : "Erro ao excluir")
                          }
                        })()
                      }}
                    >
                      Excluir
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "produtos" && !loading && (
            <div className="mt-8 space-y-8">
              <form onSubmit={onCreateProduto} className="rounded-2xl border border-border bg-card p-6 space-y-4">
                <h2 className="text-lg font-black text-foreground">Novo hambúrguer (produto)</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1 text-sm sm:col-span-2">
                    <span className="font-semibold">Nome</span>
                    <input
                      required
                      value={pNome}
                      onChange={(e) => setPNome(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm sm:col-span-2">
                    <span className="font-semibold">Descrição</span>
                    <textarea
                      value={pDesc}
                      onChange={(e) => setPDesc(e.target.value)}
                      rows={2}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    />
                  </label>
                  <label className="flex flex-col gap-1 text-sm">
                    <span className="font-semibold">Preço (R$)</span>
                    <input
                      required
                      value={pPreco}
                      onChange={(e) => setPPreco(e.target.value)}
                      inputMode="decimal"
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-sm pt-6">
                    <input type="checkbox" checked={pDisp} onChange={(e) => setPDisp(e.target.checked)} />
                    <span className="font-semibold">Disponível no cardápio público</span>
                  </label>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground">Ingredientes padrão</p>
                  <div className="mt-2 max-h-48 space-y-2 overflow-y-auto rounded-xl border border-border p-3">
                    {ingredientesSorted.length === 0 ? (
                      <p className="text-sm text-muted-foreground">Cadastre ingredientes na outra aba.</p>
                    ) : (
                      ingredientesSorted.map((ing) => (
                        <label key={ing.id} className="flex cursor-pointer items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={pIngIds.has(ing.id)}
                            onChange={() => {
                              setPIngIds((prev) => {
                                const n = new Set(prev)
                                if (n.has(ing.id)) n.delete(ing.id)
                                else n.add(ing.id)
                                return n
                              })
                            }}
                          />
                          {ing.nome}
                          {ing.categoria ? <span className="text-xs text-muted-foreground">({ing.categoria})</span> : null}
                        </label>
                      ))
                    )}
                  </div>
                </div>
                <button type="submit" className="rounded-xl bg-primary px-6 py-2.5 text-sm font-black text-primary-foreground">
                  Criar no banco
                </button>
              </form>

              <div className="flex flex-wrap gap-3 rounded-xl border border-border bg-card p-4">
                <input
                  placeholder="Buscar por nome…"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  className="min-w-[12rem] flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={prodSóDisponivel} onChange={(e) => setProdSóDisponivel(e.target.checked)} />
                  Só disponíveis
                </label>
              </div>

              <ul className="space-y-3">
                {produtosFiltrados.map((p) => (
                  <li key={p.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-black text-foreground">
                          {p.nome}{" "}
                          <span className="text-sm font-normal text-muted-foreground">#{p.id}</span>
                        </p>
                        <p className="text-sm text-primary">{formatBrl(p.preco)}</p>
                        <p className="text-xs text-muted-foreground">{p.disponivel ? "Disponível" : "Indisponível"}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          className="rounded-lg border border-border px-3 py-1 text-xs font-bold hover:border-primary"
                          onClick={() => {
                            void (async () => {
                              try {
                                await adminUpdateProduto(p.id, { disponivel: !p.disponivel })
                                toast.success(p.disponivel ? "Marcado indisponível" : "Marcado disponível")
                                await loadProdutos()
                              } catch (err) {
                                toast.error(err instanceof ApiError ? err.detail : "Erro")
                              }
                            })()
                          }}
                        >
                          Alternar disponível
                        </button>
                        <button
                          type="button"
                          className="rounded-lg border border-destructive/40 px-3 py-1 text-xs font-bold text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            if (!confirm(`Excluir produto "${p.nome}"?`)) return
                            void (async () => {
                              try {
                                await adminDeleteProduto(p.id)
                                toast.success("Produto removido")
                                await loadProdutos()
                              } catch (err) {
                                toast.error(err instanceof ApiError ? err.detail : "Erro")
                              }
                            })()
                          }}
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
