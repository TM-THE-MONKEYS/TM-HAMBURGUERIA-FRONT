const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

/** Formata valor em Real (BRL) para exibição, ex.: R$ 42,90 */
export function formatBRL(value: number): string {
  return brl.format(value)
}
