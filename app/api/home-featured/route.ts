import { NextResponse } from "next/server"
import { resolveFeaturedForHome } from "@/lib/home-featured/merge"
import { readHomeFeaturedPersisted } from "@/lib/home-featured/persistence"

export const dynamic = "force-dynamic"
export const revalidate = 0

export async function GET() {
  try {
    const raw = await readHomeFeaturedPersisted()
    const { maxVisible, products } = resolveFeaturedForHome(raw ?? undefined)
    return NextResponse.json({ maxVisible, products })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: "Não foi possível carregar os destaques." }, { status: 500 })
  }
}
