/**
 * Converte trechos de preço em BRL (ex.: cardápio em texto) para número usado na API (`preco_unitario`).
 */

export function parseBrlNumberToken(token: string): number {
  const normalized = token.replace(/\./g, "").replace(",", ".")
  const n = Number.parseFloat(normalized)
  return Number.isFinite(n) ? n : Number.NaN
}

/** Primeiro valor `R$ …` encontrado na string (ex.: `"R$ 42,90"`). */
export function parseFirstBrlFromDisplay(s: string): number | null {
  const m = s.match(/R\$\s*([\d][\d.,]*)/i)
  if (!m) return null
  const n = parseBrlNumberToken(m[1])
  return Number.isFinite(n) ? n : null
}

/**
 * Para strings com várias opções (`6 un. — R$ 26,90 • 10 un. — …`), usa a **primeira** opção
 * (menor porção na listagem) como padrão para testes de API.
 */
export function parseFirstPricedOption(prices: string): { tamanho: string; unit: number } | null {
  const chunks = prices
    .split("•")
    .map((c) => c.trim())
    .filter(Boolean)
  for (const chunk of chunks) {
    const labeled = chunk.match(/^(.*?)\s*—\s*R\$\s*([\d][\d.,]*)\s*$/i)
    if (labeled) {
      const label = labeled[1].trim() || "Único"
      const unit = parseBrlNumberToken(labeled[2])
      if (Number.isFinite(unit)) return { tamanho: label, unit }
    }
    const bare = chunk.match(/R\$\s*([\d][\d.,]*)/i)
    if (bare) {
      const unit = parseBrlNumberToken(bare[1])
      if (Number.isFinite(unit)) return { tamanho: "Único", unit }
    }
  }
  return null
}
