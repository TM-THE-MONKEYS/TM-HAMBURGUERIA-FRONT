"use client"

import Link from "next/link"
import { LayoutDashboard, Package, ShoppingBag, Store } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"

const cards = [
  {
    href: "/admin/produtos-home",
    title: "Vitrine da home",
    description: "Destaques, preços e imagens exibidos na página inicial.",
    icon: Store,
  },
  {
    href: "/admin/hamburgueres",
    title: "Cardápio na API",
    description: "Ingredientes e hambúrgueres ligados ao backend de delivery.",
    icon: Package,
  },
  {
    href: "/admin/pedidos",
    title: "Pedidos",
    description: "Lista geral e alteração de status (PENDENTE, CONCLUIDO, CANCELADO).",
    icon: ShoppingBag,
  },
] as const

export function AdminHubView() {
  const { isReady, isAuthenticated, isApiAdmin, isApiAdminLoading, isApiConfigured } = useDeliveryAuth()

  if (!isReady || isApiAdminLoading) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background pt-24 pb-16">
          <p className="mx-auto max-w-3xl px-4 text-muted-foreground">Carregando…</p>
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
          <div className="mx-auto max-w-3xl px-4">
            <p className="text-destructive">Configure NEXT_PUBLIC_API_URL.</p>
            <Link href="/" className="mt-4 inline-block text-primary hover:underline">
              Voltar ao site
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
          <div className="mx-auto max-w-3xl px-4">
            <h1 className="text-2xl font-black text-foreground">Painel administrativo</h1>
            <p className="mt-2 text-muted-foreground">Esta área é restrita a administradores da API.</p>
            <Link href="/login" className="mt-6 inline-block font-bold text-primary hover:underline">
              Fazer login
            </Link>
            <p className="mt-4">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
                ← Voltar ao site
              </Link>
            </p>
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
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-5xl">
          <Link href="/" className="text-sm text-primary hover:underline">
            ← Voltar ao site
          </Link>
          <div className="mt-6 flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <LayoutDashboard className="h-7 w-7" aria-hidden />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Painel administrativo</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                Escolha abaixo o que deseja gerenciar. O fluxo de pedidos para clientes pode ser ajustado depois, com
                calma.
              </p>
            </div>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map(({ href, title, description, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:border-primary/50 hover:shadow-md"
                >
                  <Icon className="h-8 w-8 text-primary" aria-hidden />
                  <span className="mt-4 text-lg font-black text-foreground">{title}</span>
                  <span className="mt-2 flex-1 text-sm text-muted-foreground">{description}</span>
                  <span className="mt-4 text-sm font-bold text-primary">Abrir →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  )
}
