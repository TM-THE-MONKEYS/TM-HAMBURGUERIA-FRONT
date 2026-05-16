import Link from "next/link"
import { Instagram, Phone, Mail, MapPin } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/graphics/tmb-mark.svg"
                alt={siteConfig.brandName}
                className="h-12 w-12 object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="text-primary font-bold text-lg tracking-wider uppercase truncate">
                  {siteConfig.brandName}
                </h3>
                <p className="text-muted-foreground text-xs tracking-widest">{siteConfig.taglineShort}</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-3">
              Street food premium em São Paulo: hambúrguer artesanal, frango crocante e acompanhamentos que valem a
              parada.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <img src="/graphics/truck.svg" alt="" className="h-8 w-8 object-contain shrink-0" aria-hidden />
              <span className="text-xs font-medium">Experiência food truck</span>
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-4 tracking-wide">NAVEGAÇÃO</h4>
            <nav className="space-y-2">
              <Link href="#menu" className="block text-muted-foreground hover:text-primary transition-colors">
                Cardápio
              </Link>
              <Link href="#location" className="block text-muted-foreground hover:text-primary transition-colors">
                Onde estamos
              </Link>
              <Link href="/login" className="block text-muted-foreground hover:text-primary transition-colors">
                Entrar / Minha conta
              </Link>
              <Link href="/meus-pedidos" className="block text-muted-foreground hover:text-primary transition-colors">
                Meus pedidos
              </Link>
              <Link href="#contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-4 tracking-wide">CONTATO</h4>
            <div className="space-y-3">
              <a
                href={`tel:${siteConfig.phoneTel}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden />
                {siteConfig.email}
              </a>
              <p className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-1 shrink-0" aria-hidden />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.district} — {siteConfig.address.city}/{siteConfig.address.region}{" "}
                  {siteConfig.address.postalCode}
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-muted-foreground text-sm text-center md:text-left">
              <p>© {new Date().getFullYear()} {siteConfig.legalEntity}. Todos os direitos reservados.</p>
              <span className="hidden md:inline" aria-hidden>
                •
              </span>
              <Link href="/institucional" className="hover:text-primary transition-colors">
                Institucional
              </Link>
              <span aria-hidden>•</span>
              <Link href="/privacidade" className="hover:text-primary transition-colors">
                Privacidade
              </Link>
              <span aria-hidden>•</span>
              <Link href="/termos" className="hover:text-primary transition-colors">
                Termos de uso
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <img
                className="h-10 md:h-12 w-auto"
              />
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-foreground hover:text-primary hover:bg-secondary/80 transition-all"
                aria-label={`Instagram — ${siteConfig.brandName}`}
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
