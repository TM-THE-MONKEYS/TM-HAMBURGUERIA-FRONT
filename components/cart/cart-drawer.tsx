"use client"

import * as Dialog from "@radix-ui/react-dialog"
import Link from "next/link"
import { Cart, NavArrowRight, Plus, Minus, Trash } from "iconoir-react"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { useCart } from "@/components/providers/cart-provider"

function formatBrl(n: number) {
  return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

export function CartDrawer() {
  const { isOpen, setOpen, lines, itemCount, subtotal, removeLine, setQuantity, checkout, isCheckoutLoading } =
    useCart()
  const { isApiConfigured } = useDeliveryAuth()

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[180] bg-black/50 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[181] flex w-full max-w-md flex-col border-l border-border bg-card shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right duration-200">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2">
              <Cart className="h-6 w-6 text-primary" aria-hidden />
              <Dialog.Title className="font-black text-lg tracking-tight text-foreground">Carrinho</Dialog.Title>
              {itemCount > 0 && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-bold text-primary-foreground">
                  {itemCount}
                </span>
              )}
            </div>
            <Dialog.Close
              type="button"
              className="rounded-lg px-3 py-1.5 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              Fechar
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">Itens adicionados do cardápio para teste de envio à API.</Dialog.Description>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {lines.length === 0 ? (
              <p className="text-center text-sm text-muted-foreground">
                Nada por aqui ainda. Use o bloco <span className="font-semibold text-foreground">Cardápio ao vivo</span> na
                página inicial.
              </p>
            ) : (
              <ul className="space-y-4">
                {lines.map((line) => (
                  <li
                    key={line.id}
                    className="flex gap-3 rounded-2xl border border-border bg-background/50 p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-foreground leading-snug">{line.nome}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {formatBrl(line.preco_unitario)} un. · produto #{line.produto_id}
                      </p>
                      {line.removidosLabels.length > 0 ? (
                        <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-400">
                          Sem: {line.removidosLabels.join(", ")}
                        </p>
                      ) : null}
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Diminuir quantidade"
                          className="rounded-lg border border-border p-1.5 text-foreground hover:bg-muted"
                          onClick={() => setQuantity(line.id, line.quantidade - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-bold">{line.quantidade}</span>
                        <button
                          type="button"
                          aria-label="Aumentar quantidade"
                          className="rounded-lg border border-border p-1.5 text-foreground hover:bg-muted"
                          onClick={() => setQuantity(line.id, line.quantidade + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        type="button"
                        aria-label="Remover item"
                        className="rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => removeLine(line.id)}
                      >
                        <Trash className="h-5 w-5" />
                      </button>
                      <p className="text-sm font-black text-primary">{formatBrl(line.quantidade * line.preco_unitario)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-border bg-background/80 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-black text-lg text-foreground">{formatBrl(subtotal)}</span>
            </div>
            {!isApiConfigured && (
              <p className="text-xs text-amber-600 dark:text-amber-400">
                Configure <code className="font-mono">NEXT_PUBLIC_API_URL</code> para enviar ao backend.
              </p>
            )}
            <button
              type="button"
              disabled={isCheckoutLoading || lines.length === 0}
              onClick={() => void checkout()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-black uppercase tracking-wider text-primary-foreground shadow-lg shadow-primary/25 transition hover:brightness-110 disabled:opacity-50"
            >
              {isCheckoutLoading ? "Enviando…" : "Enviar pedido (teste API)"}
              {!isCheckoutLoading && <NavArrowRight className="h-5 w-5" aria-hidden />}
            </button>
            <Link
              href="/meus-pedidos"
              className="flex w-full justify-center text-sm font-semibold text-primary hover:underline"
              onClick={() => setOpen(false)}
            >
              Ver meus pedidos
            </Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
