"use client"

import Link from "next/link"
import { useEffect } from "react"
import useSWR, { mutate } from "swr"
import { LayoutDashboard } from "lucide-react"
import { FeaturedProductCard } from "@/components/home/featured-product-card"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import type { ResolvedFeaturedProduct } from "@/lib/home-featured/types"

const fetcher = async (url: string) => {
  const res = await fetch(url, { cache: "no-store" })
  if (!res.ok) throw new Error("Falha ao carregar destaques")
  return res.json() as Promise<{ maxVisible: number; products: ResolvedFeaturedProduct[] }>
}

export function FeaturedProductsSection() {
  const { data, error, isLoading } = useSWR("/api/home-featured", fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 2000,
  })

  const { isReady, isAuthenticated, isApiConfigured, isApiAdmin, isApiAdminLoading } = useDeliveryAuth()

  const showAdministration =
    isReady && isApiConfigured && isAuthenticated && !isApiAdminLoading && isApiAdmin

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return
    const ch = new BroadcastChannel("tmb-home-featured")
    ch.onmessage = () => {
      mutate("/api/home-featured")
    }
    return () => ch.close()
  }, [])

  const products = data?.products ?? []

  return (
    <section className="relative border-y border-border bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Vitrine</p>
            <h2 className="mt-2 text-4xl font-black text-foreground tracking-tighter md:text-5xl">
              Produtos em destaque
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Os favoritos da casa — escolhidos para você sentir o melhor da The Monkeys Burger antes do cardápio
              completo.
            </p>
          </div>
          {showAdministration ? (
            <Link
              href="/admin"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-black uppercase tracking-wide text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-[1.02]"
            >
              <LayoutDashboard className="h-4 w-4" aria-hidden />
              Painel administrativo
            </Link>
          ) : null}
        </div>

        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl bg-muted/30"
                aria-hidden
              />
            ))}
          </div>
        )}

        {error && (
          <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-center text-destructive">
            Não foi possível carregar os produtos em destaque. Tente atualizar a página.
          </p>
        )}

        {!isLoading && !error && products.length === 0 && (
          <p className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground">
            Nenhum produto ativo na vitrine. Use o painel administrativo para adicionar itens.
          </p>
        )}

        {!isLoading && !error && products.length > 0 && (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <FeaturedProductCard
                key={p.productKey}
                name={p.name}
                priceLabel={p.priceLabel}
                originalPriceLabel={p.originalPriceLabel}
                description={p.description}
                image={p.image}
                badge={p.badge}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
