import { Phone, Mail, MapPin, Instagram } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary tracking-tight mb-4">CONTATO</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Dúvidas, parcerias ou quer o food truck no seu evento? Fala com a gente — respondemos o mais rápido possível.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-secondary rounded-2xl flex flex-col items-center text-center space-y-4 border-2 border-border hover:border-primary transition-colors">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Phone className="w-8 h-8 text-primary-foreground" aria-hidden />
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Telefone / WhatsApp</p>
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="text-2xl md:text-3xl font-black text-primary hover:text-primary/80 transition-colors"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <p className="text-sm text-muted-foreground">Ligação ou mensagem de voz</p>
          </div>

          <div className="p-8 bg-secondary rounded-2xl flex flex-col items-center text-center space-y-4 border-2 border-border hover:border-primary transition-colors">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-primary-foreground" aria-hidden />
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">E-mail</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-lg md:text-xl font-bold text-primary hover:text-primary/80 transition-colors break-all"
              >
                {siteConfig.email}
              </a>
            </div>
            <p className="text-sm text-muted-foreground">Orçamentos e eventos</p>
          </div>

          <div className="p-8 bg-secondary rounded-2xl flex flex-col items-center text-center space-y-4 border-2 border-border hover:border-primary transition-colors">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
              <Instagram className="w-8 h-8 text-primary-foreground" aria-hidden />
            </div>
            <div>
              <p className="text-muted-foreground text-sm mb-2">Instagram</p>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg md:text-xl font-bold text-primary hover:text-primary/80 transition-colors"
              >
                @{siteConfig.instagramHandle}
              </a>
            </div>
            <p className="text-sm text-muted-foreground">Cardápio do dia e novidades</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mt-12 p-8 bg-primary/10 rounded-2xl border-2 border-primary/30 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-6 h-6 text-primary shrink-0" aria-hidden />
            <h3 className="text-2xl font-bold text-foreground">Venha nos visitar</h3>
          </div>
          <p className="text-lg text-foreground mb-2">
            <strong className="text-primary">{siteConfig.scheduleHeadline}</strong> — {siteConfig.scheduleDetail}
          </p>
          <p className="text-muted-foreground">
            {siteConfig.address.street}, {siteConfig.address.district} — {siteConfig.address.city}/{siteConfig.address.region}
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            Contato comercial: <strong className="text-foreground">{siteConfig.contactPerson}</strong> —{" "}
            {siteConfig.legalEntityShort}
          </p>
        </div>
      </div>
    </section>
  )
}
