import { MapPin, Clock, Calendar } from "iconoir-react"
import { siteConfig } from "@/lib/site-config"

export function LocationSection() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.district}, ${siteConfig.address.city} ${siteConfig.address.region}`,
  )}`

  return (
    <section id="location" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
            <img src="/graphics/truck.svg" alt="" className="h-16 w-16 object-contain" aria-hidden />
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary tracking-tight">ONDE ESTAMOS</h2>
            <img
              src="/graphics/truck.svg"
              alt=""
              className="h-16 w-16 object-contain transform scale-x-[-1]"
              aria-hidden
            />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ponto fixo aos finais de semana em {siteConfig.address.district}, {siteConfig.address.city} — confira o mapa
            e vem buscar seu pedido.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-secondary block group ring-2 ring-transparent hover:ring-primary/50 transition-shadow"
            aria-label="Abrir localização no Google Maps"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-black" />
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_30%_40%,rgba(250,204,21,0.35),transparent_55%)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <MapPin className="w-14 h-14 text-primary mb-4 group-hover:scale-105 transition-transform" aria-hidden />
              <p className="text-primary font-black text-2xl md:text-3xl mb-2">{siteConfig.address.district}</p>
              <p className="text-foreground/90 font-semibold max-w-sm">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city} — {siteConfig.address.region}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">
                Ver no Google Maps
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/30 rounded-full animate-ping" />
                <div className="relative w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-accent-foreground" aria-hidden />
                </div>
              </div>
            </div>
          </a>

          <div className="space-y-8">
            <div className="p-8 bg-card border border-border rounded-2xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-accent-foreground" aria-hidden />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Endereço</h3>
                  <p className="text-lg text-muted-foreground">
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.district}
                    <br />
                    {siteConfig.address.city} — {siteConfig.address.region}
                    <br />
                    CEP {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6 text-primary" aria-hidden />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Dias de operação</h3>
                  <p className="text-muted-foreground">{siteConfig.scheduleHeadline}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" aria-hidden />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Horário</h3>
                  <p className="text-muted-foreground">{siteConfig.scheduleDetail}</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary/10 border border-primary/30 rounded-xl">
              <h4 className="text-xl font-bold text-primary mb-2">Festas, corporativos e festivais</h4>
              <p className="text-foreground">
                Montamos cardápio sob medida para seu evento em São Paulo e região. Chama no e-mail ou no Instagram.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
