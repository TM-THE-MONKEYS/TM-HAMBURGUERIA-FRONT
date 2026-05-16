import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export const metadata = {
  title: "Termos de uso",
  description: `Termos de uso e condições gerais de contratação — ${siteConfig.brandName}.`,
}

export default function TermosPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden />
            <span>Voltar ao início</span>
          </Link>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Termos de uso</h1>
            <p className="text-muted-foreground">
              {siteConfig.legalEntity} — {siteConfig.brandName}
            </p>
            <p className="text-sm text-muted-foreground mt-2">Última atualização: maio de 2026.</p>
          </div>

          <div className="prose prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary max-w-none space-y-8">
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Aceitação</h2>
              <p>
                Ao utilizar o site, redes sociais ou serviços de {siteConfig.brandName}, você declara ter lido e
                concordado com estes Termos de uso. Se não concordar, interrompa o uso imediatamente.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Serviço</h2>
              <p>
                Oferecemos preparo e venda de alimentos em food truck e formatos combinados previamente. Cardápio,
                preços e disponibilidade podem variar conforme local, data e estoque, sempre comunicados nos canais
                oficiais.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Preços e pagamento</h2>
              <p>
                Todos os valores são em Real brasileiro (BRL) e incluem tributos aplicáveis conforme a legislação.
                Formas de pagamento aceitas são informadas no ponto de venda (dinheiro, Pix, cartões, etc.).
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Alimentação e restrições</h2>
              <p>
                Informamos ingredientes e opções certificadas Artesanal quando aplicável. Clientes com alergias ou
                restrições alimentares devem avisar a equipe antes do pedido. Não nos responsabilizamos por reações a
                ingredientes não comunicados pelo cliente.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Foro</h2>
              <p>
                Estes termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de São Paulo — capital,
                com renúncia a qualquer outro, por mais privilegiado que seja.
              </p>
            </section>

            <p className="text-sm text-muted-foreground">
              Dúvidas? Escreva para{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>

            <div className="flex gap-4 pt-8 border-t border-border text-sm">
              <Link href="/privacidade" className="text-primary hover:underline">
                Política de privacidade
              </Link>
              <Link href="/institucional" className="text-primary hover:underline">
                Institucional
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
