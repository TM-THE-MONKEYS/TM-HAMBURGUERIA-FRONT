import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CadastroClient } from "./cadastro-client"

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastro na API de delivery — The Monkeys Burger.",
}

export default function CadastroPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/" className="text-sm text-primary hover:underline">
            ← Voltar ao início
          </Link>
          <h1 className="mt-6 text-4xl font-black text-primary tracking-tight">Criar conta</h1>
          <p className="mt-2 text-muted-foreground">
            Após cadastrar, faça login para obter o token e usar pedidos (conforme documentação da API).
          </p>
          <div className="mt-10">
            <CadastroClient />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
