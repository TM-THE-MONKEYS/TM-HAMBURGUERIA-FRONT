"use client"

import Link from "next/link"
import { Cart, LogIn, LogOut, Menu, User, Xmark, MapPin } from "iconoir-react"
import { useBoolean } from "@/hooks/use-boolean"
import { siteConfig } from "@/lib/site-config"
import { useCart } from "@/components/providers/cart-provider"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { useLoginModal } from "@/components/providers/login-modal-provider"

export function Header() {
  const { value: isOpen, toggle, setFalse: closeMenu } = useBoolean(false)
  const { itemCount, setOpen: setCartOpen } = useCart()
  const { isAuthenticated, logout, isReady } = useDeliveryAuth()
  const { openLogin } = useLoginModal()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-2">
          <Link href="/" className="flex items-center gap-3 min-w-0 shrink">
            <img
              src="/graphics/tmb-logo-horizontal.svg"
              alt={siteConfig.brandName}
              className="h-10 sm:h-12 md:h-14 w-auto max-w-[min(100%,220px)] sm:max-w-[280px] object-left object-contain"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#menu"
              className="text-foreground hover:text-primary transition-colors font-medium tracking-wide"
            >
              Cardápio
            </Link>
            <Link
              href="#location"
              className="text-foreground hover:text-primary transition-colors font-medium tracking-wide"
            >
              Onde estamos
            </Link>
            <Link
              href="#contact"
              className="text-foreground hover:text-primary transition-colors font-medium tracking-wide"
            >
              Contato
            </Link>
            <div className="flex items-center gap-2 text-accent">
              <MapPin className="w-5 h-5 shrink-0" aria-hidden />
              <span className="text-sm font-medium whitespace-nowrap">{siteConfig.regionLabel}</span>
            </div>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex items-center justify-center rounded-xl border border-border bg-card p-2.5 text-foreground transition hover:border-primary/50 hover:text-primary"
              aria-label={`Abrir carrinho${itemCount ? `, ${itemCount} itens` : ""}`}
            >
              <Cart className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-black text-primary-foreground">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </button>

            {isReady && isAuthenticated ? (
              <>
                <Link
                  href="/meus-pedidos"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-2 text-sm font-bold text-foreground transition hover:border-primary/50 hover:text-primary"
                >
                  <User className="h-5 w-5" aria-hidden />
                  <span className="max-w-[7rem] truncate">Pedidos</span>
                </Link>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  aria-label="Sair"
                >
                  <LogOut className="h-5 w-5" aria-hidden />
                  <span className="hidden lg:inline">Sair</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => openLogin()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-2 sm:px-4 text-sm font-black uppercase tracking-wide text-primary-foreground shadow-md shadow-primary/20 transition hover:brightness-110"
              >
                <LogIn className="h-5 w-5 shrink-0" aria-hidden />
                <span className="hidden sm:inline">Entrar</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggle}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors shrink-0"
              aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              aria-expanded={isOpen}
            >
              {isOpen ? <Xmark className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="md:hidden py-4 border-t border-border" aria-label="Menu principal">
            <div className="flex flex-col gap-4">
              <Link
                href="#menu"
                className="text-foreground hover:text-primary transition-colors font-medium tracking-wide py-2"
                onClick={closeMenu}
              >
                Cardápio
              </Link>
              <Link
                href="#location"
                className="text-foreground hover:text-primary transition-colors font-medium tracking-wide py-2"
                onClick={closeMenu}
              >
                Onde estamos
              </Link>
              <Link
                href="#contact"
                className="text-foreground hover:text-primary transition-colors font-medium tracking-wide py-2"
                onClick={closeMenu}
              >
                Contato
              </Link>
              <div className="flex flex-col gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 font-bold text-foreground"
                  onClick={() => {
                    setCartOpen(true)
                    closeMenu()
                  }}
                >
                  <Cart className="h-5 w-5" aria-hidden />
                  Carrinho {itemCount > 0 ? `(${itemCount})` : ""}
                </button>
                {isReady && isAuthenticated ? (
                  <>
                    <Link
                      href="/meus-pedidos"
                      className="text-center py-2 font-semibold text-primary"
                      onClick={closeMenu}
                    >
                      Meus pedidos
                    </Link>
                    <button type="button" className="py-2 text-muted-foreground" onClick={() => logout()}>
                      Sair
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="rounded-xl bg-primary py-3 font-black uppercase tracking-wide text-primary-foreground"
                    onClick={() => {
                      openLogin()
                      closeMenu()
                    }}
                  >
                    Entrar
                  </button>
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
