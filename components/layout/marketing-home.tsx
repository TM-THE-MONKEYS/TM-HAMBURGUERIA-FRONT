import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CardapioDeliverySection } from "@/components/cardapio/cardapio-delivery-section"
import { FeaturedProductsSection } from "@/components/home/featured-products-section"
import { MenuSection } from "@/components/menu-section"
import { LocationSection } from "@/components/location-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"

/** Composição da landing principal (The Monkeys Burger). Mantém a página enxuta para SEO/JSON-LD. */
export function MarketingHome() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedProductsSection />
      <CardapioDeliverySection />
      <MenuSection />
      <LocationSection />
      <ContactSection />
      <Footer />
      <StickyCTA />
    </main>
  )
}
