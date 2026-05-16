import { apiRequest } from "@/lib/api/client"
import type {
  CardapioProduto,
  IngredienteCardapio,
  IngredienteCreateBody,
  PedidoResumoApi,
  ProdutoCreateBody,
  ProdutoUpdateBody,
} from "@/lib/api/types"

export async function adminListIngredientes(): Promise<IngredienteCardapio[]> {
  return apiRequest<IngredienteCardapio[]>("/admin/ingredientes", { method: "GET", auth: true })
}

export async function adminCreateIngrediente(body: IngredienteCreateBody): Promise<IngredienteCardapio> {
  return apiRequest<IngredienteCardapio>("/admin/ingredientes", { method: "POST", body, auth: true })
}

export async function adminUpdateIngrediente(
  id: number,
  body: IngredienteCreateBody,
): Promise<IngredienteCardapio> {
  return apiRequest<IngredienteCardapio>(`/admin/ingredientes/${id}`, { method: "PUT", body, auth: true })
}

export async function adminDeleteIngrediente(id: number): Promise<void> {
  await apiRequest<Record<string, never>>(`/admin/ingredientes/${id}`, { method: "DELETE", auth: true })
}

export async function adminListCardapio(): Promise<CardapioProduto[]> {
  return apiRequest<CardapioProduto[]>("/admin/cardapio", { method: "GET", auth: true })
}

export async function adminCreateProduto(body: ProdutoCreateBody): Promise<CardapioProduto> {
  return apiRequest<CardapioProduto>("/admin/cardapio", { method: "POST", body, auth: true })
}

export async function adminUpdateProduto(id: number, body: ProdutoUpdateBody): Promise<CardapioProduto> {
  return apiRequest<CardapioProduto>(`/admin/cardapio/${id}`, { method: "PUT", body, auth: true })
}

export async function adminDeleteProduto(id: number): Promise<void> {
  await apiRequest<Record<string, never>>(`/admin/cardapio/${id}`, { method: "DELETE", auth: true })
}

export async function adminListPedidos(): Promise<PedidoResumoApi[]> {
  return apiRequest<PedidoResumoApi[]>("/admin/pedidos", { method: "GET", auth: true })
}

export type AdminAtualizarStatusResponse = {
  mensagem: string
  pedido_id: number
  status: string
}

export async function adminUpdatePedidoStatus(
  pedidoId: number,
  novoStatus: string,
): Promise<AdminAtualizarStatusResponse> {
  const q = new URLSearchParams({ novo_status: novoStatus })
  return apiRequest<AdminAtualizarStatusResponse>(`/admin/pedidos/${pedidoId}/status?${q.toString()}`, {
    method: "PUT",
    auth: true,
  })
}
