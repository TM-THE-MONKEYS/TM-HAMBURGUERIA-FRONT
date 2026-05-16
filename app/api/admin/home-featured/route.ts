import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { z } from "zod"
import { getAdminCookieName, verifyAdminSessionToken } from "@/lib/admin-session"
import { readHomeFeaturedPersisted, writeHomeFeaturedPersisted } from "@/lib/home-featured/persistence"
import { applyHomeFeaturedItemDefaults, getEditorState } from "@/lib/home-featured/merge"
import { getFullProductCatalog } from "@/lib/catalog/product-catalog"
import type { HomeFeaturedPersisted } from "@/lib/home-featured/types"
import { revalidatePath } from "next/cache"

const itemSchema = z.object({
  productKey: z.string().min(1),
  active: z.boolean(),
  sortOrder: z.number().int(),
  badge: z.enum(["none", "promo", "bestseller"]),
  customImageUrl: z.string().nullable().optional(),
  priceLabelOverride: z.string().nullable().optional(),
  promoActive: z.boolean().optional(),
  promoPriceLabel: z.string().nullable().optional(),
  originalPriceLabel: z.string().nullable().optional(),
})

const bodySchema = z.object({
  version: z.literal(1),
  maxVisible: z.number().int().min(1).max(24),
  items: z.array(itemSchema),
})

async function isAuthed(): Promise<boolean> {
  const secret = process.env.ADMIN_PANEL_SECRET
  if (!secret) return false
  const cookieStore = await cookies()
  const token = cookieStore.get(getAdminCookieName())?.value
  return verifyAdminSessionToken(token, secret)
}

export async function GET() {
  if (!process.env.ADMIN_PANEL_SECRET) {
    return NextResponse.json({ error: "ADMIN_PANEL_SECRET não configurado no servidor." }, { status: 503 })
  }
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 })
  }
  const raw = await readHomeFeaturedPersisted()
  const config = getEditorState(raw ?? undefined)
  const catalog = getFullProductCatalog()
  return NextResponse.json({ config, catalog })
}

export async function PUT(req: Request) {
  if (!process.env.ADMIN_PANEL_SECRET) {
    return NextResponse.json({ error: "ADMIN_PANEL_SECRET não configurado no servidor." }, { status: 503 })
  }
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 })
  }

  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Payload inválido.", details: parsed.error.flatten() }, { status: 400 })
  }

  const keys = new Set<string>()
  for (const row of parsed.data.items) {
    if (keys.has(row.productKey)) {
      return NextResponse.json({ error: `Produto duplicado na lista: ${row.productKey}` }, { status: 400 })
    }
    keys.add(row.productKey)
  }

  const catalogKeys = new Set(getFullProductCatalog().map((p) => p.productKey))
  for (const row of parsed.data.items) {
    if (!catalogKeys.has(row.productKey)) {
      return NextResponse.json({ error: `Chave de produto desconhecida: ${row.productKey}` }, { status: 400 })
    }
  }

  const normalized: HomeFeaturedPersisted = {
    version: 1,
    maxVisible: parsed.data.maxVisible,
    items: parsed.data.items
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((row, index) =>
        applyHomeFeaturedItemDefaults(
          {
            productKey: row.productKey,
            active: row.active,
            sortOrder: index,
            badge: row.badge,
            customImageUrl: row.customImageUrl ?? null,
            priceLabelOverride: row.priceLabelOverride ?? null,
            promoActive: row.promoActive,
            promoPriceLabel: row.promoPriceLabel ?? null,
            originalPriceLabel: row.originalPriceLabel ?? null,
          },
          index,
        ),
      ),
  }

  try {
    await writeHomeFeaturedPersisted(normalized)
    revalidatePath("/")
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Falha ao gravar no armazenamento." }, { status: 500 })
  }

  return NextResponse.json({ ok: true, config: normalized })
}
