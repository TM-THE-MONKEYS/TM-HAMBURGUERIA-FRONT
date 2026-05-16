import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createClient } from "@supabase/supabase-js"
import { getAdminCookieName, verifyAdminSessionToken } from "@/lib/admin-session"
import { slugifyName } from "@/lib/catalog/slug"

async function isAuthed(): Promise<boolean> {
  const secret = process.env.ADMIN_PANEL_SECRET
  if (!secret) return false
  const cookieStore = await cookies()
  const token = cookieStore.get(getAdminCookieName())?.value
  return verifyAdminSessionToken(token, secret)
}

export async function POST(req: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 })
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json(
      {
        error:
          "Upload requer Supabase configurado (NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY) e bucket público `product-images`.",
      },
      { status: 501 },
    )
  }

  const form = await req.formData()
  const file = form.get("file")
  if (!(file instanceof Blob) || file.size === 0) {
    return NextResponse.json({ error: "Arquivo ausente." }, { status: 400 })
  }

  if (file.size > 2 * 1024 * 1024) {
    return NextResponse.json({ error: "Arquivo muito grande (máx. 2 MB)." }, { status: 400 })
  }

  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const original = (form.get("filename") as string) || "upload.webp"
  const safe = slugifyName(original.replace(/\.[^.]+$/, "")) || "upload"
  const ext = (original.split(".").pop() || "webp").toLowerCase()
  const objectPath = `home-custom/${Date.now()}-${safe}.${ext}`

  const buf = Buffer.from(await file.arrayBuffer())
  const contentType = file.type || "image/webp"

  const { error: upErr } = await supabase.storage.from("product-images").upload(objectPath, buf, {
    contentType,
    upsert: true,
  })
  if (upErr) {
    console.error(upErr)
    return NextResponse.json(
      { error: "Falha no upload. Verifique se o bucket `product-images` existe e as políticas permitem insert." },
      { status: 500 },
    )
  }

  const { data } = supabase.storage.from("product-images").getPublicUrl(objectPath)
  return NextResponse.json({ url: data.publicUrl })
}
