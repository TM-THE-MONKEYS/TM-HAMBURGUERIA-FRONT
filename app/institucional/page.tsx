import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export const metadata = {
  title: "Institucional",
  description: `Informações da empresa e do food truck ${siteConfig.brandName} em São Paulo.`,
}

export default function InstitucionalPage() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Institucional</h1>
            <p className="text-muted-foreground">{siteConfig.brandName}</p>
          </div>

          <div className="space-y-8 text-muted-foreground">
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Quem somos</h2>
              <p className="mb-4">
                A {siteConfig.brandName} é uma marca de street food premium focada em hambúrgueres artesanais, frango
                crocante e molhos exclusivos, com operação em food truck na cidade de São Paulo.
              </p>
              <p>
                Nossa proposta une sabor marcante, ingredientes selecionados e um visual urbano — sem abrir mão do
                respeito ao cliente e da transparência no cardápio.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Razão social</h2>
              <p>
                <strong className="text-foreground">{siteConfig.legalEntity}</strong>
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.district} — {siteConfig.address.city}/{siteConfig.address.region}
                <br />
                CEP {siteConfig.address.postalCode}
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">Contato</h2>
              <p>
                E-mail:{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  {siteConfig.email}
                </a>
                <br />
                Telefone:{" "}
                <a href={`tel:${siteConfig.phoneTel}`} className="text-primary hover:underline">
                  {siteConfig.phoneDisplay}
                </a>
              </p>
            </section>

            <p className="text-sm">
              Os dados acima são exemplificativos para desenvolvimento — substitua por CNPJ, inscrições estaduais e
              endereço oficiais antes de publicar em produção.
            </p>

            <div className="flex gap-4 pt-8 border-t border-border text-sm">
              <Link href="/privacidade" className="text-primary hover:underline">
                Política de privacidade
              </Link>
              <Link href="/termos" className="text-primary hover:underline">
                Termos de uso
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
