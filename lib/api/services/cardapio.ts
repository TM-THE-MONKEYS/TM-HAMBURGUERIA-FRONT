import { apiRequest } from "@/lib/api/client"
import type { CardapioProduto } from "@/lib/api/types"

/** GET /cardapio — produtos disponíveis (sem autenticação). */
export async function fetchCardapio(): Promise<CardapioProduto[]> {
  return apiRequest<CardapioProduto[]>("/cardapio", { method: "GET" })
}

/** GET /cardapio/{id} */
export async function fetchCardapioProduto(produtoId: number): Promise<CardapioProduto> {
  return apiRequest<CardapioProduto>(`/cardapio/${produtoId}`, { method: "GET" })
}
