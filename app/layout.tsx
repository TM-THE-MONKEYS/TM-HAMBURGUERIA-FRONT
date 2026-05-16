import type React from "react"
import type { Metadata, Viewport } from "next"
import { Oswald, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "sonner"
import "./globals.css"
import { siteConfig } from "@/lib/site-config"
import { DeliveryAuthProvider } from "@/components/providers/delivery-auth-provider"
import { DeliveryCommerceProvider } from "@/components/providers/delivery-commerce-provider"

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} | Hambúrguer artesanal e frango crocante em São Paulo`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "The Monkeys Burger — hambúrgueres artesanais, frango empanado crocante e street food premium no melhor estilo urbano. Atendimento em Montenegro. Opções 100% Artesanal.",
  keywords: [
    "The Monkeys Burger",
    "hamburgueria São Paulo",
    "burger artesanal SP",
    "food truck São Paulo",
    "frango frito delivery",
    "hambúrguer artesanal",
    "street food Montenegro",
    "burger premium Brasil",
  ],
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  publisher: siteConfig.legalEntity,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: `${siteConfig.brandName} | Street food premium`,
    description:
      "Hambúrgueres artesanais, frango crocante e molhos da casa. Sabor forte, estilo urbano — The Monkeys Burger em São Paulo.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/graphics/tasty burger.svg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} — hambúrgueres artesanais`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | Street food premium`,
    description:
      "Hambúrguer artesanal, frango crocante e molhos exclusivos. Encontre o food truck em São Paulo.",
    images: ["/graphics/tasty burger.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/graphics/tmb-favicon.svg", type: "image/svg+xml" }],
    shortcut: "/graphics/tmb-favicon.svg",
    apple: "/graphics/tmb-mark.svg",
  },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = {
  themeColor: "#1a1a1a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="canonical" href={siteConfig.siteUrl} />
      </head>
      <body className={`${oswald.variable} ${playfair.variable} font-sans antialiased`}>
        <DeliveryAuthProvider>
          <DeliveryCommerceProvider>{children}</DeliveryCommerceProvider>
        </DeliveryAuthProvider>
        <Toaster richColors position="top-center" />
        <Analytics />
      </body>
    </html>
  )
}
