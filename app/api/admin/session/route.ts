import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createAdminSessionToken, getAdminCookieName } from "@/lib/admin-session"

export async function POST(req: Request) {
  const secret = process.env.ADMIN_PANEL_SECRET
  if (!secret) {
    return NextResponse.json(
      { error: "ADMIN_PANEL_SECRET não configurado no servidor." },
      { status: 503 },
    )
  }

  let body: { secret?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 })
  }

  if (body.secret !== secret) {
    return NextResponse.json({ error: "Credenciais inválidas." }, { status: 401 })
  }

  const token = createAdminSessionToken(secret)
  const cookieStore = await cookies()
  cookieStore.set(getAdminCookieName(), token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return NextResponse.json({ ok: true })
}

export async function DELETE() {
  const cookieStore = await cookies()
  cookieStore.delete(getAdminCookieName())
  return NextResponse.json({ ok: true })
}
