import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export const metadata = {
  title: "Política de privacidade",
  description: `Como tratamos dados pessoais — ${siteConfig.brandName}, em conformidade com a LGPD.`,
}

export default function PrivacidadePage() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">Política de privacidade</h1>
            <p className="text-muted-foreground">
              {siteConfig.legalEntity} — {siteConfig.brandName}
            </p>
            <p className="text-sm text-muted-foreground mt-2">Última atualização: maio de 2026.</p>
          </div>

          <div className="prose prose-invert prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary max-w-none space-y-8">
            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Controlador</h2>
              <p>
                O controlador dos dados pessoais tratados por este site é {siteConfig.legalEntity}, com sede em{" "}
                {siteConfig.address.city}, {siteConfig.address.region}, Brasil. Contato:{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Dados que podemos coletar</h2>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Dados de navegação (páginas visitadas, tipo de dispositivo, horário aproximado).</li>
                <li>Dados enviados voluntariamente por e-mail ou redes sociais (nome, telefone, mensagem).</li>
                <li>Dados de analytics quando habilitados (ex.: estatísticas agregadas de acesso).</li>
              </ul>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Finalidades</h2>
              <p>
                Utilizamos dados para responder contatos, melhorar o site, cumprir obrigações legais e proteger
                direitos em processos administrativos ou judiciais, quando necessário.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Base legal (LGPD)</h2>
              <p>
                Tratamentos baseados em consentimento, execução de contrato, legítimo interesse (como segurança e
                métricas agregadas) ou cumprimento de obrigação legal, conforme cada hipótese.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Seus direitos</h2>
              <p>
                Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação
                de dados desnecessários, informação sobre compartilhamentos e revogação de consentimento, nos termos da
                Lei nº 13.709/2018 (LGPD), pelo e-mail acima.
              </p>
            </section>

            <section className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Retenção</h2>
              <p>
                Mantemos dados apenas pelo tempo necessário às finalidades descritas ou para cumprimento de prazos
                legais.
              </p>
            </section>

            <div className="flex gap-4 pt-8 border-t border-border text-sm">
              <Link href="/termos" className="text-primary hover:underline">
                Termos de uso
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
