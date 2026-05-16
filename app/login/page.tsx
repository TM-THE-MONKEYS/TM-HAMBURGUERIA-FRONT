import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { LoginClient } from "./login-client"

export const metadata: Metadata = {
  title: "Entrar",
  description: "Acesse sua conta para acompanhar pedidos — The Monkeys Burger.",
}

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm text-primary hover:underline">
            ← Voltar ao início
          </Link>
          <h1 className="mt-6 text-4xl font-black text-primary tracking-tight">Entrar</h1>
          <p className="mt-2 text-muted-foreground">Use a mesma conta da API de delivery (FastAPI).</p>
          <div className="mt-10">
            <LoginClient />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
