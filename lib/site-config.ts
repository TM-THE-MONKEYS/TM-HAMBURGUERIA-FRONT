/** Configuração pública da marca e do negócio (Brasil / pt-BR). Ajuste valores ao publicar. */
export const siteConfig = {
  brandName: "The Monkeys Burger",
  brandNameShort: "Monkeys Burger",
  tagline: "Hambúrguer artesanal diretamente da floresta.",
  taglineShort: "Hambúrguer artesanal diretamente da floresta.",

  siteUrl: "https://themonkeysburger.com.br",

  phoneDisplay: "+55 (51) 99548-5038",
  phoneTel: "+5551995485038",

  email: "contato@themonkeysburger.com.br",

  /** Endereço de exemplo — substitua pelo endereço real da unidade ou food truck. */
  address: {
    street: "Avenida Ernesto Popp, 919",
    district: "Bela Vista",
    city: "Montenegro",
    region: "RS",
    postalCode: "95780-000",
    country: "BR",
  },

  geo: {
    latitude: "-23.5489",
    longitude: "-46.6388",
  },

  /** Texto curto para navbar / chips de região */
  regionLabel: "Montenegro",

  instagramHandle: "themonkeysburger",
  get instagramUrl() {
    return `https://www.instagram.com/${this.TheMonkeysBurger}`
  },

  /** Dias e horário de atendimento (texto visível) */
  scheduleHeadline: "Todas as sextas e sábados",
  scheduleDetail: "18:00 – 23:00",

  /** Razão social fictícia para páginas institucionais — substitua pelos dados reais. */
  legalEntity: "The Monkeys Burger LTDA",
  legalEntityShort: "The Monkeys Burger",
  contactPerson: "Departamento Comercial",

  /** URLs de imagem absolutas (SEO / Open Graph) */
  get ogImageUrl() {
    return `${this.siteUrl}/graphics/tasty burger.svg`
  },
  get logoUrl() {
    return `${this.siteUrl}/graphics/tmb-logo-horizontal.svg`
  },
} as const
