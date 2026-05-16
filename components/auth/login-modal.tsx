"use client"

import * as Dialog from "@radix-ui/react-dialog"
import Link from "next/link"
import { useState } from "react"
import { Xmark } from "iconoir-react"
import { toast } from "sonner"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { useLoginModal } from "@/components/providers/login-modal-provider"
import { ApiError } from "@/lib/api/errors"

export function LoginModal() {
  const { isOpen, closeLogin, afterLoginRef } = useLoginModal()
  const { login, isReady, isApiConfigured, isAuthenticated } = useDeliveryAuth()
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isApiConfigured) {
      toast.error("Configure NEXT_PUBLIC_API_URL no .env.local")
      return
    }
    setLoading(true)
    const pending = afterLoginRef.current
    try {
      await login(email, senha)
      toast.success("Login realizado")
      afterLoginRef.current = undefined
      await pending?.()
      closeLogin()
      setSenha("")
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : "Falha no login"
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) closeLogin()
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[200] bg-black/65 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-[max(1rem,min(8vh,4rem))] z-[201] w-[min(calc(100%-1.5rem),26rem)] -translate-x-1/2 rounded-3xl border border-primary/35 bg-gradient-to-b from-card via-card to-background p-0 shadow-[0_0_0_1px_rgba(251,191,36,0.12),0_24px_80px_rgba(0,0,0,0.55)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <div className="relative overflow-hidden rounded-3xl">
            <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-primary/25 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-amber-500/15 blur-2xl" />

            <div className="relative border-b border-border/80 bg-background/40 px-6 py-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Dialog.Title className="font-black text-2xl tracking-tight text-foreground">
                    Entrar
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                    Acesse sua conta para enviar pedidos à API e ver o histórico.
                  </Dialog.Description>
                </div>
                <Dialog.Close
                  type="button"
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Fechar"
                >
                  <Xmark className="h-5 w-5" />
                </Dialog.Close>
              </div>
            </div>

            <div className="relative px-6 py-6">
              {!isReady ? (
                <p className="text-center text-muted-foreground">Carregando…</p>
              ) : isAuthenticated ? (
                <p className="text-center text-sm text-muted-foreground">Você já está conectado.</p>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  {!isApiConfigured && (
                    <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
                      Defina <code className="font-mono">NEXT_PUBLIC_API_URL</code> (ex.:{" "}
                      <code className="font-mono">http://127.0.0.1:8000</code>) e alinhe{" "}
                      <code className="font-mono">CORS_ORIGINS</code> no backend.
                    </p>
                  )}
                  <div>
                    <label htmlFor="modal-login-email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      E-mail
                    </label>
                    <input
                      id="modal-login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-foreground outline-none ring-primary/30 transition-shadow focus:ring-2"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-login-senha" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Senha
                    </label>
                    <input
                      id="modal-login-senha"
                      type="password"
                      autoComplete="current-password"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                      required
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-3 text-foreground outline-none ring-primary/30 transition-shadow focus:ring-2"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-xl bg-primary py-3.5 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/30 transition hover:brightness-110 disabled:opacity-60"
                  >
                    {loading ? "Entrando…" : "Entrar"}
                  </button>
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm">
                    <Link href="/cadastro" className="font-semibold text-primary hover:underline" onClick={() => closeLogin()}>
                      Criar conta
                    </Link>
                    <span className="text-muted-foreground" aria-hidden>
                      ·
                    </span>
                    <Link href="/login" className="text-muted-foreground hover:text-foreground hover:underline" onClick={() => closeLogin()}>
                      Página de login
                    </Link>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
