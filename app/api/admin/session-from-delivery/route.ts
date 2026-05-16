import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { createAdminSessionToken, getAdminCookieName } from "@/lib/admin-session"

function getApiBase(): string | null {
  const raw = (process.env.NEXT_PUBLIC_API_URL ?? "").trim().replace(/\/$/, "")
  return raw || null
}

/**
 * Cria o cookie do painel admin (mesmo fluxo que POST /api/admin/session) quando o JWT
 * da API de delivery pertence a um usuário com `admin: true` (consulta GET /auth/me).
 */
export async function POST(req: Request) {
  const secret = process.env.ADMIN_PANEL_SECRET
  if (!secret) {
    return NextResponse.json(
      { error: "ADMIN_PANEL_SECRET não configurado no servidor." },
      { status: 503 },
    )
  }

  const base = getApiBase()
  if (!base) {
    return NextResponse.json(
      { error: "NEXT_PUBLIC_API_URL não configurado no servidor." },
      { status: 503 },
    )
  }

  let body: { accessToken?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 })
  }

  const accessToken = typeof body.accessToken === "string" ? body.accessToken.trim() : ""
  if (!accessToken) {
    return NextResponse.json({ error: "accessToken é obrigatório." }, { status: 400 })
  }

  const meRes = await fetch(`${base}/auth/me`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  })

  if (!meRes.ok) {
    return NextResponse.json(
      { error: "Não foi possível validar o token na API (login delivery)." },
      { status: 401 },
    )
  }

  const me = (await meRes.json()) as { admin?: boolean }
  if (!me.admin) {
    return NextResponse.json(
      { error: "Esta conta não é administradora na API." },
      { status: 403 },
    )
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
