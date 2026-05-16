"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import useSWR from "swr"
import { toast } from "sonner"
import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { ArrowLeft, Loader2, Save } from "lucide-react"
import type { CatalogProduct } from "@/lib/catalog/product-catalog"
import type { HomeFeaturedBadge, HomeFeaturedItemPersisted, HomeFeaturedPersisted } from "@/lib/home-featured/types"
import { applyHomeFeaturedItemDefaults, resolveFeaturedForHome } from "@/lib/home-featured/merge"
import { SortableFeaturedRow } from "@/components/admin/home-featured/sortable-featured-row"
import { FeaturedProductCard } from "@/components/home/featured-product-card"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"

type AdminPayload = { config: HomeFeaturedPersisted; catalog: CatalogProduct[] }

async function fetchAdmin(url: string): Promise<AdminPayload | { unauthorized: true }> {
  const res = await fetch(url, { credentials: "include" })
  if (res.status === 401) return { unauthorized: true }
  if (res.status === 503) {
    const j = await res.json().catch(() => ({}))
    throw new Error((j as { error?: string }).error || "Painel indisponível (configure o servidor).")
  }
  if (!res.ok) {
    const j = await res.json().catch(() => ({}))
    throw new Error((j as { error?: string }).error || "Erro ao carregar painel")
  }
  return res.json()
}

export function AdminProdutosHome() {
  const { data, error, isLoading, mutate } = useSWR("/api/admin/home-featured", fetchAdmin, {
    shouldRetryOnError: false,
    revalidateOnFocus: false,
  })

  const { accessToken, isAuthenticated, isReady } = useDeliveryAuth()
  const [secret, setSecret] = useState("")
  const [loginLoading, setLoginLoading] = useState(false)
  const [apiBridgeLoading, setApiBridgeLoading] = useState(false)
  const bridgeAutoDone = useRef(false)
  const [config, setConfig] = useState<HomeFeaturedPersisted | null>(null)
  const [catalog, setCatalog] = useState<CatalogProduct[]>([])
  const [saving, setSaving] = useState(false)
  const [uploadBusyKey, setUploadBusyKey] = useState<string | null>(null)
  const [addKey, setAddKey] = useState("")

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const unauthorized = data && "unauthorized" in data && data.unauthorized

  const tryDeliveryAdminSession = useCallback(async () => {
    if (!accessToken) {
      toast.message("Faça login no site (conta da API) antes, pelo botão Entrar.")
      return false
    }
    setApiBridgeLoading(true)
    try {
      const res = await fetch("/api/admin/session-from-delivery", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accessToken }),
      })
      const j = await res.json().catch(() => ({}))
      if (res.ok) {
        toast.success("Painel liberado com sua conta administradora da API.")
        await mutate()
        return true
      }
      if (res.status === 403) {
        toast.message((j as { error?: string }).error || "Esta conta não é administradora na API.")
      } else {
        toast.error((j as { error?: string }).error || "Não foi possível validar o login na API.")
      }
      return false
    } finally {
      setApiBridgeLoading(false)
    }
  }, [accessToken, mutate])

  useEffect(() => {
    if (!unauthorized) bridgeAutoDone.current = false
  }, [unauthorized])

  useEffect(() => {
    if (!isReady || !unauthorized || !isAuthenticated || !accessToken || bridgeAutoDone.current) return
    bridgeAutoDone.current = true
    void tryDeliveryAdminSession()
  }, [isReady, unauthorized, isAuthenticated, accessToken, tryDeliveryAdminSession])

  useEffect(() => {
    if (data && !("unauthorized" in data)) {
      setConfig(structuredClone(data.config))
      setCatalog(data.catalog)
    }
  }, [data])

  const catalogByKey = useMemo(() => {
    const m = new Map<string, CatalogProduct>()
    for (const p of catalog) m.set(p.productKey, p)
    return m
  }, [catalog])

  const availableToAdd = useMemo(() => {
    if (!config) return []
    const used = new Set(config.items.map((i) => i.productKey))
    return catalog.filter((p) => !used.has(p.productKey))
  }, [catalog, config])

  const preview = useMemo(() => {
    if (!config) return { maxVisible: 6, products: [] as ReturnType<typeof resolveFeaturedForHome>["products"] }
    return resolveFeaturedForHome(config)
  }, [config])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ secret }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error((j as { error?: string }).error || "Falha no login")
        return
      }
      toast.success("Sessão iniciada")
      setSecret("")
      await mutate()
    } finally {
      setLoginLoading(false)
    }
  }

  const handleDragEnd = (event: DragEndEvent) => {
    if (!config) return
    const { active, over } = event
    if (!over || active.id === over.id) return
    setConfig((prev) => {
      if (!prev) return prev
      const oldIndex = prev.items.findIndex((i) => i.productKey === active.id)
      const newIndex = prev.items.findIndex((i) => i.productKey === over.id)
      if (oldIndex < 0 || newIndex < 0) return prev
      const items = arrayMove(prev.items, oldIndex, newIndex).map((item, idx) => ({ ...item, sortOrder: idx }))
      return { ...prev, items }
    })
  }

  const toggleActive = (key: string) => {
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((i) => (i.productKey === key ? { ...i, active: !i.active } : i)),
          }
        : prev,
    )
  }

  const badgeChange = (key: string, badge: HomeFeaturedBadge) => {
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((i) => (i.productKey === key ? { ...i, badge } : i)),
          }
        : prev,
    )
  }

  const removeRow = (key: string) => {
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items
              .filter((i) => i.productKey !== key)
              .map((item, idx) => ({ ...item, sortOrder: idx })),
          }
        : prev,
    )
  }

  const patchRow = useCallback((productKey: string, patch: Partial<HomeFeaturedItemPersisted>) => {
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((i) => (i.productKey === productKey ? { ...i, ...patch } : i)),
          }
        : prev,
    )
  }, [])

  const clearCustom = (key: string) => {
    setConfig((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((i) => (i.productKey === key ? { ...i, customImageUrl: null } : i)),
          }
        : prev,
    )
  }

  const uploadCustom = async (key: string, file: File) => {
    setUploadBusyKey(key)
    try {
      const fd = new FormData()
      fd.append("file", file)
      fd.append("filename", file.name)
      const res = await fetch("/api/admin/upload-product-image", {
        method: "POST",
        credentials: "include",
        body: fd,
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error((j as { error?: string }).error || "Upload falhou")
        return
      }
      const url = (j as { url?: string }).url
      if (!url) {
        toast.error("Resposta inválida do servidor")
        return
      }
      setConfig((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((i) => (i.productKey === key ? { ...i, customImageUrl: url } : i)),
            }
          : prev,
      )
      toast.success("Imagem atualizada (salve para persistir)")
    } finally {
      setUploadBusyKey(null)
    }
  }

  const addProduct = () => {
    if (!config || !addKey) return
    if (config.items.some((i) => i.productKey === addKey)) {
      toast.error("Produto já está na lista")
      return
    }
    const next = applyHomeFeaturedItemDefaults(
      {
        productKey: addKey,
        active: true,
        sortOrder: config.items.length,
        badge: "none",
        customImageUrl: null,
      },
      config.items.length,
    )
    setConfig({ ...config, items: [...config.items, next] })
    setAddKey("")
    toast.success("Adicionado à lista (salve para publicar)")
  }

  const save = async () => {
    if (!config) return
    setSaving(true)
    try {
      const res = await fetch("/api/admin/home-featured", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error((j as { error?: string }).error || "Erro ao salvar")
        return
      }
      toast.success("Alterações salvas — a página inicial será atualizada.")
      if (typeof BroadcastChannel !== "undefined") {
        const ch = new BroadcastChannel("tmb-home-featured")
        ch.postMessage({ type: "refresh" })
        ch.close()
      }
      await mutate()
    } finally {
      setSaving(false)
    }
  }

  if (isLoading && !data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" aria-label="Carregando" />
      </div>
    )
  }

  if (unauthorized) {
    return (
      <main className="min-h-screen bg-background px-4 py-24">
        <div className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 shadow-xl">
          <h1 className="text-2xl font-black text-foreground">Painel — destaques da home</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            O painel usa um cookie próprio do Next.js. Você pode entrar de duas formas:{" "}
            <strong className="text-foreground">conta administradora da API</strong> (delivery) ou a{" "}
            <strong className="text-foreground">chave</strong>{" "}
            <code className="text-primary">ADMIN_PANEL_SECRET</code> do <code className="text-primary">.env.local</code>.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            Na API, o usuário precisa ter <code className="text-foreground">admin = true</code> no banco. O backend deve expor{" "}
            <code className="text-foreground">GET /auth/me</code> (Bearer) — atualize o Backend-delivery se ainda não tiver essa rota.
          </p>
          {isAuthenticated && accessToken ? (
            <div className="mt-4 rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-sm text-foreground">Você está logado na API neste navegador.</p>
              <button
                type="button"
                disabled={apiBridgeLoading}
                onClick={() => {
                  bridgeAutoDone.current = false
                  void tryDeliveryAdminSession()
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-primary/50 bg-primary/10 py-2.5 text-sm font-bold text-primary hover:bg-primary/20 disabled:opacity-60"
              >
                {apiBridgeLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                Liberar painel com conta admin da API
              </button>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Entrar no site
              </Link>{" "}
              com a conta que tem perfil admin na API, depois volte a esta página.
            </p>
          )}
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ou use a chave do servidor</p>
          <form onSubmit={handleLogin} className="mt-3 space-y-4">
            <label className="block text-sm font-semibold text-foreground">
              Chave de acesso
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
                autoComplete="current-password"
                required
              />
            </label>
            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-bold text-primary-foreground disabled:opacity-60"
            >
              {loginLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Entrar
            </button>
          </form>
          <Link href="/" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao site
          </Link>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen bg-background px-4 py-24 text-center">
        <p className="text-destructive">{(error as Error).message}</p>
        <Link href="/" className="mt-4 inline-block text-primary hover:underline">
          Voltar ao início
        </Link>
      </main>
    )
  }

  if (!unauthorized && data && !("unauthorized" in data) && !config) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" aria-label="Carregando editor" />
      </div>
    )
  }

  if (!config) {
    return null
  }

  return (
    <main className="min-h-screen bg-background pb-24 pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <Link href="/admin" className="inline-flex items-center gap-2 text-primary hover:underline">
                <ArrowLeft className="h-4 w-4" />
                Painel administrativo
              </Link>
              <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary hover:underline">
                Ir ao site
              </Link>
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground md:text-4xl">
              Gerenciar produtos da página inicial
            </h1>
            <p className="mt-2 text-muted-foreground">
              Arraste para reordenar, ative ou desative itens, ajuste <strong className="text-foreground">preço</strong> e{" "}
              <strong className="text-foreground">promoções</strong> (preço original + promocional). Salve para gravar no
              banco / arquivo.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-black uppercase tracking-wide text-primary-foreground shadow-lg disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
              Salvar alterações
            </button>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/admin/session", { method: "DELETE", credentials: "include" })
                toast.message("Sessão encerrada")
                await mutate()
              }}
              className="rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              Sair do painel
            </button>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-4">
              <label className="block text-sm font-bold text-foreground">
                Quantidade máxima na home
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={config.maxVisible}
                  onChange={(e) =>
                    setConfig((prev) =>
                      prev ? { ...prev, maxVisible: Math.min(24, Math.max(1, Number(e.target.value) || 1)) } : prev,
                    )
                  }
                  className="mt-2 w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2 font-mono text-foreground"
                />
              </label>
              <p className="mt-2 text-xs text-muted-foreground">
                Apenas os primeiros {config.maxVisible} produtos <strong>ativos</strong> aparecem para o visitante,
                respeitando a ordem abaixo.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <p className="font-bold text-foreground">Adicionar produto do cardápio</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end">
                <label className="min-w-0 flex-1 text-sm">
                  <span className="text-muted-foreground">Produto</span>
                  <select
                    value={addKey}
                    onChange={(e) => setAddKey(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
                  >
                    <option value="">Selecione…</option>
                    {availableToAdd.map((p) => (
                      <option key={p.productKey} value={p.productKey}>
                        {p.name} — {p.priceLabel}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  type="button"
                  onClick={addProduct}
                  disabled={!addKey}
                  className="rounded-lg border-2 border-primary px-4 py-2 font-bold text-primary hover:bg-primary/10 disabled:opacity-40"
                >
                  Adicionar
                </button>
              </div>
              {availableToAdd.length === 0 && (
                <p className="mt-2 text-xs text-amber-600">Todos os produtos do catálogo já estão na lista.</p>
              )}
            </div>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext
                items={config.items.map((i) => i.productKey)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {config.items.map((row) => (
                    <SortableFeaturedRow
                      key={row.productKey}
                      row={row}
                      catalogProduct={catalogByKey.get(row.productKey)}
                      onToggleActive={toggleActive}
                      onBadgeChange={badgeChange}
                      onPatchRow={patchRow}
                      onRemove={removeRow}
                      onClearCustomImage={clearCustom}
                      onUploadCustomImage={uploadCustom}
                      uploadBusyKey={uploadBusyKey}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>

          <div>
            <div className="sticky top-24 space-y-4">
              <div className="rounded-xl border-2 border-primary/40 bg-card p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">Preview ao vivo</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Simulação do que o visitante vê após salvar (até {preview.maxVisible} itens ativos).
                </p>
              </div>
              <div className="grid max-h-[70vh] gap-4 overflow-y-auto sm:grid-cols-2">
                {preview.products.length === 0 ? (
                  <p className="col-span-full rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                    Nenhum item ativo ou chaves inválidas. Ative produtos na lista à esquerda.
                  </p>
                ) : (
                  preview.products.map((p) => (
                    <FeaturedProductCard
                      key={p.productKey}
                      name={p.name}
                      priceLabel={p.priceLabel}
                      originalPriceLabel={p.originalPriceLabel}
                      description={p.description}
                      image={p.image}
                      badge={p.badge}
                      compact
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
