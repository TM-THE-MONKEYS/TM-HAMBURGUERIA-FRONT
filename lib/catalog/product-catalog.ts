import { dipItems, friedChickenItems, appetizerItems, menuItemsByCategory, type MenuCategoryId } from "@/lib/menu-config"
import { productKey } from "@/lib/catalog/slug"

export type CatalogProductKind = "menu" | "appetizer" | "fried" | "dip"

export type CatalogProduct = {
  productKey: string
  kind: CatalogProductKind
  categoryId: MenuCategoryId | "extra"
  name: string
  /** Preço curto para exibição */
  priceLabel: string
  description: string
  image: string
}

function menuCatalog(): CatalogProduct[] {
  const cats: MenuCategoryId[] = ["beef", "chicken", "veggie", "drinks"]
  const out: CatalogProduct[] = []
  for (const cat of cats) {
    for (const item of menuItemsByCategory[cat]) {
      const key = productKey(cat, item.name)
      out.push({
        productKey: key,
        kind: "menu",
        categoryId: cat,
        name: item.name,
        priceLabel: item.price,
        description: item.description,
        image: item.image ?? "/placeholder.svg",
      })
    }
  }
  return out
}

function extrasCatalog(): CatalogProduct[] {
  const out: CatalogProduct[] = []
  for (const item of appetizerItems) {
    out.push({
      productKey: productKey("appetizer", item.name),
      kind: "appetizer",
      categoryId: "extra",
      name: item.name,
      priceLabel: item.prices,
      description: item.prices,
      image: item.image,
    })
  }
  for (const item of friedChickenItems) {
    out.push({
      productKey: productKey("fried", item.name),
      kind: "fried",
      categoryId: "extra",
      name: item.name,
      priceLabel: item.prices,
      description: item.prices,
      image: item.image,
    })
  }
  for (const item of dipItems) {
    out.push({
      productKey: productKey("dip", item.name),
      kind: "dip",
      categoryId: "extra",
      name: item.name,
      priceLabel: item.price,
      description: item.name,
      image: "/graphics/dips.svg",
    })
  }
  return out
}

const _catalog: CatalogProduct[] = [...menuCatalog(), ...extrasCatalog()]

const byKey = new Map(_catalog.map((p) => [p.productKey, p]))

export function getFullProductCatalog(): CatalogProduct[] {
  return _catalog
}

export function getCatalogProductByKey(key: string): CatalogProduct | undefined {
  return byKey.get(key)
}
