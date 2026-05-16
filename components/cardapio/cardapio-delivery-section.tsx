"use client"

import { useMemo, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Minus, NavArrowDown, Plus, Search, Xmark } from "iconoir-react"
import { CardapioProvider, useCardapio } from "@/components/providers/cardapio-provider"
import { useCart } from "@/components/providers/cart-provider"
import type { CardapioProduto } from "@/lib/api/types"

function formatBrl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

function uniqCategories(produtos: CardapioProduto[]) {
  const s = new Set<string>()
  for (const p of produtos) {
    for (const ing of p.ingredientes) {
      const c = ing.categoria?.trim()
      if (c) s.add(c)
    }
  }
  return [...s].sort((a, b) => a.localeCompare(b, "pt-BR"))
}

function PedirDialog({
  produto,
  open,
  onOpenChange,
}: {
  produto: CardapioProduto | null
  open: boolean
  onOpenChange: (o: boolean) => void
}) {
  const { addCardapioItem } = useCart()
  const [remover, setRemover] = useState<Set<number>>(new Set())
  const [qtd, setQtd] = useState(1)

  const reset = () => {
    setRemover(new Set())
    setQtd(1)
  }

  if (!produto) return null

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        if (!o) reset()
        onOpenChange(o)
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[160] bg-black/50 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[161] w-[min(100vw-1.5rem,28rem)] max-h-[85vh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl data-[state=open]:animate-in data-[state=closed]:zoom-out-95">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Dialog.Title className="text-xl font-black tracking-tight text-foreground">{produto.nome}</Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                Marque ingredientes para retirar deste pedido. O preço é o do cardápio no momento do checkout.
              </Dialog.Description>
            </div>
            <Dialog.Close
              type="button"
              className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Fechar"
            >
              <Xmark className="h-5 w-5" />
            </Dialog.Close>
          </div>
          {produto.descricao ? (
            <p className="mt-3 text-sm text-foreground/80">{produto.descricao}</p>
          ) : null}
          <p className="mt-2 text-lg font-black text-primary">{formatBrl(produto.preco)}</p>

          <div className="mt-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Ingredientes</p>
            {produto.ingredientes.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhum ingrediente listado para este produto.</p>
            ) : (
              <ul className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-border bg-background/50 p-3">
                {produto.ingredientes.map((ing) => {
                  const checked = remover.has(ing.id)
                  return (
                    <li key={ing.id}>
                      <label className="flex cursor-pointer items-start gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            setRemover((prev) => {
                              const n = new Set(prev)
                              if (n.has(ing.id)) n.delete(ing.id)
                              else n.add(ing.id)
                              return n
                            })
                          }}
                          className="mt-1"
                        />
                        <span>
                          <span className="font-semibold text-foreground">Sem {ing.nome}</span>
                          {ing.categoria ? (
                            <span className="ml-2 text-xs text-muted-foreground">({ing.categoria})</span>
                          ) : null}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm font-semibold text-muted-foreground">Quantidade</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-lg border border-border p-2 hover:bg-muted"
                aria-label="Menos"
                onClick={() => setQtd((q) => Math.max(1, q - 1))}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[2rem] text-center font-bold">{qtd}</span>
              <button
                type="button"
                className="rounded-lg border border-border p-2 hover:bg-muted"
                aria-label="Mais"
                onClick={() => setQtd((q) => Math.min(99, q + 1))}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-primary py-3.5 text-sm font-black uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110"
            onClick={() => {
              addCardapioItem({
                produto,
                quantidade: qtd,
                ingredientes_remover: [...remover],
              })
              onOpenChange(false)
              reset()
            }}
          >
            Adicionar ao carrinho
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function CardapioDeliveryInner() {
  const { produtos, loading, error, refetch } = useCardapio()
  const [search, setSearch] = useState("")
  const [categoria, setCategoria] = useState<string>("")
  const [precoMin, setPrecoMin] = useState("")
  const [precoMax, setPrecoMax] = useState("")
  const [dialogProduct, setDialogProduct] = useState<CardapioProduto | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const categorias = useMemo(() => uniqCategories(produtos), [produtos])

  const filtrados = useMemo(() => {
    const s = search.trim().toLowerCase()
    const min = precoMin.trim() === "" ? null : Number.parseFloat(precoMin.replace(",", "."))
    const max = precoMax.trim() === "" ? null : Number.parseFloat(precoMax.replace(",", "."))
    return produtos.filter((p) => {
      if (!p.disponivel) return false
      if (s) {
        const blob = `${p.nome} ${p.descricao ?? ""}`.toLowerCase()
        if (!blob.includes(s)) return false
      }
      if (categoria) {
        const hasCat = p.ingredientes.some((i) => (i.categoria ?? "").trim() === categoria)
        if (!hasCat) return false
      }
      if (min != null && !Number.isNaN(min) && p.preco < min) return false
      if (max != null && !Number.isNaN(max) && p.preco > max) return false
      return true
    })
  }, [produtos, search, categoria, precoMin, precoMax])

  return (
    <section id="cardapio-delivery" className="scroll-mt-24 border-y border-border bg-muted/20 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Delivery</p>
            <h2 className="mt-2 text-4xl font-black tracking-tighter text-foreground md:text-5xl">Cardápio ao vivo</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Itens vindos da API (<code className="rounded bg-muted px-1 text-xs">GET /cardapio</code>). Personalize
              removendo ingredientes antes de enviar o pedido.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void refetch()}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl border-2 border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition hover:border-primary"
          >
            Atualizar lista
          </button>
        </div>

        <div className="mb-10 grid gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-muted-foreground">Buscar</span>
            <span className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Nome ou descrição"
                className="w-full rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-foreground"
              />
            </span>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-muted-foreground">Categoria (ingrediente)</span>
            <span className="relative">
              <NavArrowDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full appearance-none rounded-lg border border-input bg-background py-2 pl-3 pr-9 text-foreground"
              >
                <option value="">Todas</option>
                {categorias.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-muted-foreground">Preço mín. (R$)</span>
            <input
              value={precoMin}
              onChange={(e) => setPrecoMin(e.target.value)}
              inputMode="decimal"
              placeholder="ex: 15"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="font-semibold text-muted-foreground">Preço máx. (R$)</span>
            <input
              value={precoMax}
              onChange={(e) => setPrecoMax(e.target.value)}
              inputMode="decimal"
              placeholder="ex: 45"
              className="w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
            />
          </label>
        </div>

        {loading && <p className="text-center text-muted-foreground">Carregando cardápio…</p>}
        {error && (
          <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-center text-destructive">
            {error}
          </p>
        )}
        {!loading && !error && filtrados.length === 0 && (
          <p className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
            Nenhum item com os filtros atuais.
          </p>
        )}

        {!loading && !error && filtrados.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtrados.map((p) => (
              <article
                key={p.id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40"
              >
                <h3 className="text-xl font-black text-foreground">{p.nome}</h3>
                {p.descricao ? (
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.descricao}</p>
                ) : null}
                <p className="mt-3 text-2xl font-black text-primary">{formatBrl(p.preco)}</p>
                {p.ingredientes.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {p.ingredientes.slice(0, 8).map((ing) => (
                      <li
                        key={ing.id}
                        className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground"
                      >
                        {ing.nome}
                        {ing.categoria ? (
                          <span className="text-muted-foreground"> · {ing.categoria}</span>
                        ) : null}
                      </li>
                    ))}
                    {p.ingredientes.length > 8 ? (
                      <li className="text-[11px] text-muted-foreground">+{p.ingredientes.length - 8}</li>
                    ) : null}
                  </ul>
                )}
                <button
                  type="button"
                  className="mt-5 w-full rounded-xl border-2 border-primary/40 bg-primary/10 py-3 text-sm font-black uppercase tracking-wide text-primary transition hover:bg-primary hover:text-primary-foreground"
                  onClick={() => {
                    setDialogProduct(p)
                    setDialogOpen(true)
                  }}
                >
                  Personalizar e pedir
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <PedirDialog produto={dialogProduct} open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  )
}

export function CardapioDeliverySection() {
  return (
    <CardapioProvider>
      <CardapioDeliveryInner />
    </CardapioProvider>
  )
}
