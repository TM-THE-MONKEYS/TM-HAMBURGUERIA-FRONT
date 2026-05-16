import { getCatalogProductByKey } from "@/lib/catalog/product-catalog"
import type { HomeFeaturedItemPersisted, HomeFeaturedPersisted, ResolvedFeaturedProduct } from "@/lib/home-featured/types"
import { defaultHomeFeaturedPersisted } from "@/lib/home-featured/defaults"

/** Garante campos novos e coerência da promoção (só ativa com os dois preços). */
export function applyHomeFeaturedItemDefaults(
  row: Partial<HomeFeaturedItemPersisted> & { productKey: string },
  sortOrderFallback: number,
): HomeFeaturedItemPersisted {
  const promoPrice = (row.promoPriceLabel ?? "").trim()
  const originalPrice = (row.originalPriceLabel ?? "").trim()
  const promoActive = Boolean(row.promoActive) && promoPrice.length > 0 && originalPrice.length > 0
  return {
    productKey: row.productKey,
    active: Boolean(row.active),
    sortOrder: typeof row.sortOrder === "number" ? row.sortOrder : sortOrderFallback,
    badge: row.badge === "promo" || row.badge === "bestseller" ? row.badge : "none",
    customImageUrl: row.customImageUrl ?? null,
    priceLabelOverride: (row.priceLabelOverride ?? "").trim() || null,
    promoActive,
    promoPriceLabel: promoActive ? promoPrice : null,
    originalPriceLabel: promoActive ? originalPrice : null,
  }
}

function normalizePersisted(input: HomeFeaturedPersisted | null | undefined): HomeFeaturedPersisted {
  if (!input || input.version !== 1 || !Array.isArray(input.items)) {
    return {
      ...defaultHomeFeaturedPersisted,
      items: defaultHomeFeaturedPersisted.items.map((i, idx) => applyHomeFeaturedItemDefaults(i, idx)),
    }
  }
  const seen = new Set<string>()
  const items = input.items
    .filter((row) => {
      if (seen.has(row.productKey)) return false
      seen.add(row.productKey)
      return true
    })
    .map((row, idx) => applyHomeFeaturedItemDefaults(row, typeof row.sortOrder === "number" ? row.sortOrder : idx))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((row, idx) => ({ ...row, sortOrder: idx }))

  const maxVisible = Math.min(24, Math.max(1, Math.floor(input.maxVisible) || 6))

  return { version: 1, maxVisible, items }
}

export function resolveFeaturedForHome(
  persisted: HomeFeaturedPersisted | null | undefined,
): { maxVisible: number; products: ResolvedFeaturedProduct[] } {
  const config = normalizePersisted(persisted)
  const sorted = [...config.items].sort((a, b) => a.sortOrder - b.sortOrder)
  const products: ResolvedFeaturedProduct[] = []

  for (const row of sorted) {
    if (!row.active) continue
    const base = getCatalogProductByKey(row.productKey)
    if (!base) continue

    let priceLabel = base.priceLabel
    let originalPriceLabel: string | null = null

    const promoPrice = row.promoPriceLabel?.trim()
    const originalPrice = row.originalPriceLabel?.trim()
    if (row.promoActive && promoPrice && originalPrice) {
      priceLabel = promoPrice
      originalPriceLabel = originalPrice
    } else if (row.priceLabelOverride?.trim()) {
      priceLabel = row.priceLabelOverride.trim()
    }

    products.push({
      productKey: row.productKey,
      name: base.name,
      priceLabel,
      originalPriceLabel,
      description: base.description,
      image: row.customImageUrl || base.image,
      badge: row.badge,
    })
    if (products.length >= config.maxVisible) break
  }

  return { maxVisible: config.maxVisible, products }
}

export function getEditorState(persisted: HomeFeaturedPersisted | null | undefined): HomeFeaturedPersisted {
  return normalizePersisted(persisted)
}
