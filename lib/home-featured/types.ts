export type HomeFeaturedBadge = "none" | "promo" | "bestseller"

export type HomeFeaturedItemPersisted = {
  productKey: string
  active: boolean
  sortOrder: number
  badge: HomeFeaturedBadge
  /** URL pública (ex.: Supabase Storage) ou caminho /public */
  customImageUrl: string | null
  /**
   * Texto exibido como preço na vitrine quando não há promoção ativa.
   * Vazio = usa o preço do catálogo.
   */
  priceLabelOverride: string | null
  /** Promoção: preço promocional + original tachado (ambos obrigatórios para exibir). */
  promoActive: boolean
  promoPriceLabel: string | null
  originalPriceLabel: string | null
}

export type HomeFeaturedPersisted = {
  version: 1
  maxVisible: number
  items: HomeFeaturedItemPersisted[]
}

export type ResolvedFeaturedProduct = {
  productKey: string
  name: string
  /** Preço principal na vitrine (promocional se houver promoção). */
  priceLabel: string
  /** Preço de referência tachado (só com promoção). */
  originalPriceLabel: string | null
  description: string
  image: string
  badge: HomeFeaturedBadge
}
