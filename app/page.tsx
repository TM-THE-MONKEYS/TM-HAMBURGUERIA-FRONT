import { MarketingHome } from "@/components/layout/marketing-home"
import { siteConfig } from "@/lib/site-config"

export default function Home() {
  const base = siteConfig.siteUrl

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Restaurant",
        "@id": `${base}/#restaurant`,
        name: siteConfig.brandName,
        description:
          "Hamburgueria urbana com blend artesanal, frango empanado crocante e acompanhamentos premium. Opções 100% Artesanal.",
        url: base,
        telephone: siteConfig.phoneTel,
        servesCuisine: ["Hambúrguer", "Artesanal", "Street food", "Frango frito", "Americana"],
        priceRange: "$$",
        image: `${base}/graphics/tasty burger.svg`,
        logo: `${base}/graphics/tmb-logo-horizontal.svg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Friday", "Saturday"],
            opens: "18:00",
            closes: "23:00",
          },
        ],
        paymentAccepted: "Dinheiro, Pix, cartões de débito e crédito",
        currenciesAccepted: "BRL",
      },
      {
        "@type": "FoodEstablishment",
        "@id": `${base}/#foodestablishment`,
        name: siteConfig.brandName,
        hasMenu: {
          "@type": "Menu",
          hasMenuSection: [
            {
              "@type": "MenuSection",
              name: "Hambúrgueres de carne",
              description: "Blend bovino 140 g, preparo artesanal, opções Artesanal.",
              hasMenuItem: [
                {
                  "@type": "MenuItem",
                  name: "Cheesy Buffalo",
                  description:
                    "Pão brioche, blend 140 g, queijo, molho da casa, picles, cebola, tomate e alface.",
                  offers: { "@type": "Offer", price: "42.90", priceCurrency: "BRL" },
                  suitableForDiet: "https://schema.org/ArtesanalDiet",
                },
                {
                  "@type": "MenuItem",
                  name: "Angry Bull",
                  description: "Blend 140 g, queijo, molho chili com cheddar e jalapeño.",
                  offers: { "@type": "Offer", price: "48.90", priceCurrency: "BRL" },
                  suitableForDiet: "https://schema.org/ArtesanalDiet",
                },
              ],
            },
            {
              "@type": "MenuSection",
              name: "Frango crocante",
              description: "Tiras e asas empanadas.",
              hasMenuItem: [
                {
                  "@type": "MenuItem",
                  name: "Tiras de frango",
                  description: "Porções em tamanhos variados — consulte o cardápio.",
                  offers: { "@type": "Offer", price: "32.90", priceCurrency: "BRL" },
                  suitableForDiet: "https://schema.org/ArtesanalDiet",
                },
              ],
            },
          ],
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${base}/#localbusiness`,
        name: siteConfig.brandName,
        description: "Food service premium com operação em food truck e eventos na cidade de São Paulo.",
        slogan: siteConfig.tagline,
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "Certificação Artesanal",
          name: "100% Artesanal",
        },  
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: siteConfig.brandName,
        description: "Hambúrguer artesanal e street food premium — The Monkeys Burger.",
        publisher: { "@id": `${base}/#restaurant` },
        inLanguage: "pt-BR",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MarketingHome />
    </>
  )
}
