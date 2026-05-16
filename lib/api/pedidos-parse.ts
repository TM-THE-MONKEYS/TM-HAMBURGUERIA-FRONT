/**
 * O backend pode devolver só texto; ver README-INTEGRACAO-API.md (ex.: "… ID do pedido: 3").
 */
export function parsePedidoIdFromCriarPedidoMensagem(mensagem: string): number | null {
  const byLabel = mensagem.match(/ID\s+do\s+pedido\s*:\s*(\d+)/i)
  if (byLabel) return Number.parseInt(byLabel[1], 10)
  const tail = mensagem.match(/:\s*(\d+)\s*$/m)
  if (tail) return Number.parseInt(tail[1], 10)
  const any = mensagem.match(/(\d{1,9})/g)
  if (any?.length) return Number.parseInt(any[any.length - 1], 10)
  return null
}

/** Preferência: campo `pedido_id` no JSON; fallback: regex na `mensagem`. */
export function extractPedidoIdFromCriarPedidoResponse(data: unknown): number | null {
  if (data && typeof data === "object") {
    const o = data as { pedido_id?: unknown; mensagem?: unknown }
    if (typeof o.pedido_id === "number" && Number.isFinite(o.pedido_id)) return o.pedido_id
    if (typeof o.pedido_id === "string" && /^\d+$/.test(o.pedido_id)) return Number.parseInt(o.pedido_id, 10)
    if (typeof o.mensagem === "string") return parsePedidoIdFromCriarPedidoMensagem(o.mensagem)
  }
  return null
}
