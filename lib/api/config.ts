/**
 * URL base da API FastAPI (Backend Delivery).
 * @see README do backend: variável NEXT_PUBLIC_API_URL
 */
export function getPublicApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "")
}

export function isApiUrlConfigured(): boolean {
  return getPublicApiUrl().length > 0
}

/** Usado em fluxos que exigem API (login, pedidos). Lança erro claro se faltar env. */
export function requirePublicApiUrl(): string {
  const url = getPublicApiUrl()
  if (!url) {
    throw new Error(
      "Configure NEXT_PUBLIC_API_URL no .env.local (ex.: http://127.0.0.1:8000). Veja .env.example e o README de integração da API.",
    )
  }
  return url
}
