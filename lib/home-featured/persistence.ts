import { promises as fs } from "fs"
import path from "path"
import { createClient } from "@supabase/supabase-js"
import type { HomeFeaturedPersisted } from "@/lib/home-featured/types"

const FILE_REL = path.join("data", "home-featured.json")

function useSupabase(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

export async function readHomeFeaturedPersisted(): Promise<HomeFeaturedPersisted | null> {
  if (useSupabase()) {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { data, error } = await supabase.from("home_featured_snapshot").select("payload").eq("id", 1).maybeSingle()
    if (error) {
      console.error("[home-featured] supabase read", error.message)
      return null
    }
    if (!data?.payload) return null
    return data.payload as HomeFeaturedPersisted
  }

  const filePath = path.join(process.cwd(), FILE_REL)
  try {
    const raw = await fs.readFile(filePath, "utf8")
    return JSON.parse(raw) as HomeFeaturedPersisted
  } catch {
    return null
  }
}

export async function writeHomeFeaturedPersisted(payload: HomeFeaturedPersisted): Promise<void> {
  if (useSupabase()) {
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
    const { error } = await supabase.from("home_featured_snapshot").upsert(
      {
        id: 1,
        payload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" },
    )
    if (error) throw new Error(error.message)
    return
  }

  const filePath = path.join(process.cwd(), FILE_REL)
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2), "utf8")
}
