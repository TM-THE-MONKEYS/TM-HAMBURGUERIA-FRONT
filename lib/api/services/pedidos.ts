import { apiRequest } from "@/lib/api/client"
import type { CriarPedidoResponse, ItemPedidoCreateBody, PedidoResumoApi } from "@/lib/api/types"

/** POST /pedidos/pedido — corpo vazio; dono do pedido vem do JWT. */
export async function criarPedido(): Promise<CriarPedidoResponse> {
  return apiRequest<CriarPedidoResponse>("/pedidos/pedido", {
    method: "POST",
    auth: true,
  })
}

export async function listarPedidos(): Promise<PedidoResumoApi[]> {
  return apiRequest<PedidoResumoApi[]>("/pedidos/listar", { method: "GET", auth: true })
}

export async function visualizarPedido(pedidoId: number): Promise<PedidoResumoApi> {
  return apiRequest<PedidoResumoApi>(`/pedidos/visualizar/${pedidoId}`, { method: "GET", auth: true })
}

export async function adicionarItemPedido(
  pedidoId: number,
  body: ItemPedidoCreateBody,
): Promise<unknown> {
  return apiRequest<unknown>(`/pedidos/pedido/adicionar_item/${pedidoId}`, {
    method: "POST",
    body,
    auth: true,
  })
}

export async function removerItemPedido(idItemPedido: number): Promise<unknown> {
  return apiRequest<unknown>(`/pedidos/pedido/remover_item/${idItemPedido}`, {
    method: "DELETE",
    auth: true,
  })
}

export async function cancelarPedido(pedidoId: number): Promise<unknown> {
  return apiRequest<unknown>(`/pedidos/pedido/cancelar/${pedidoId}`, {
    method: "POST",
    auth: true,
  })
}
