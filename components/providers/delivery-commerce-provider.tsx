"use client"

import type { ReactNode } from "react"
import { LoginModal } from "@/components/auth/login-modal"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { CartProvider } from "@/components/providers/cart-provider"
import { LoginModalProvider } from "@/components/providers/login-modal-provider"

/** Carrinho, checkout contra a API e modal de login (overlay). Deve ficar dentro de `DeliveryAuthProvider`. */
export function DeliveryCommerceProvider({ children }: { children: ReactNode }) {
  return (
    <LoginModalProvider>
      <CartProvider>
        {children}
        <LoginModal />
        <CartDrawer />
      </CartProvider>
    </LoginModalProvider>
  )
}
