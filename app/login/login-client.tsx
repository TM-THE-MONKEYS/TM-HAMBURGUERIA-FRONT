"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { ApiError } from "@/lib/api/errors"

export function LoginClient() {
  const router = useRouter()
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
    try {
      await login(email, senha)
      toast.success("Login realizado")
      router.push("/")
      router.refresh()
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : "Falha no login"
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  if (!isReady) {
    return (
      <div className="flex justify-center py-12">
        <p className="text-muted-foreground">Carregando…</p>
      </div>
    )
  }

  if (isAuthenticated) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 text-center">
        <p className="text-foreground font-medium">Você já está conectado.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link href="/" className="text-primary font-semibold hover:underline">
            Ir ao início
          </Link>
          <Link href="/meus-pedidos" className="text-primary font-semibold hover:underline">
            Meus pedidos
          </Link>
          <Link href="/cadastro" className="text-muted-foreground text-sm hover:underline">
            Criar outra conta
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border border-border bg-card p-8 shadow-lg">
      {!isApiConfigured && (
        <p className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400">
          Defina <code className="font-mono">NEXT_PUBLIC_API_URL</code> apontando para o FastAPI (ex.:{" "}
          <code className="font-mono">http://127.0.0.1:8000</code>). No backend, inclua esta origem em{" "}
          <code className="font-mono">CORS_ORIGINS</code>.
        </p>
      )}
      <div>
        <label htmlFor="login-email" className="block text-sm font-semibold text-foreground">
          E-mail
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
        />
      </div>
      <div>
        <label htmlFor="login-senha" className="block text-sm font-semibold text-foreground">
          Senha
        </label>
        <input
          id="login-senha"
          type="password"
          autoComplete="current-password"
          required
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
        />
      </div>
      <button
        type="submit"
        disabled={loading || !isApiConfigured}
        className="w-full rounded-lg bg-primary py-3 font-black uppercase tracking-wide text-primary-foreground disabled:opacity-50"
      >
        {loading ? "Entrando…" : "Entrar"}
      </button>
      <p className="text-center text-sm text-muted-foreground">
        Não tem conta?{" "}
        <Link href="/cadastro" className="font-semibold text-primary hover:underline">
          Cadastre-se
        </Link>
      </p>
    </form>
  )
}
