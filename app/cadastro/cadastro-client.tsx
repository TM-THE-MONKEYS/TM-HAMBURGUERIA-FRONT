"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useDeliveryAuth } from "@/components/providers/delivery-auth-provider"
import { ApiError } from "@/lib/api/errors"

export function CadastroClient() {
  const router = useRouter()
  const { register, isReady, isApiConfigured } = useDeliveryAuth()
  const [nome, setNome] = useState("")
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
      await register({ nome, email, senha, ativo: true })
      toast.success("Conta criada. Faça login para continuar.")
      router.push("/login")
    } catch (err) {
      const msg = err instanceof ApiError ? err.detail : "Não foi possível cadastrar"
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

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-md space-y-4 rounded-2xl border border-border bg-card p-8 shadow-lg">
      {!isApiConfigured && (
        <p className="rounded-lg bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400">
          Configure <code className="font-mono">NEXT_PUBLIC_API_URL</code> e o CORS no backend.
        </p>
      )}
      <div>
        <label htmlFor="cad-nome" className="block text-sm font-semibold text-foreground">
          Nome
        </label>
        <input
          id="cad-nome"
          required
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
        />
      </div>
      <div>
        <label htmlFor="cad-email" className="block text-sm font-semibold text-foreground">
          E-mail
        </label>
        <input
          id="cad-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-2 text-foreground"
        />
      </div>
      <div>
        <label htmlFor="cad-senha" className="block text-sm font-semibold text-foreground">
          Senha
        </label>
        <input
          id="cad-senha"
          type="password"
          required
          minLength={4}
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
        {loading ? "Criando conta…" : "Criar conta"}
      </button>
      <p className="text-center text-sm text-muted-foreground">
        Já tem conta?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  )
}
