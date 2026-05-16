/** Chave estável para o catálogo (categoria + nome slugificado). */
export function slugifyName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

export function productKey(category: string, name: string): string {
  return `${category}:${slugifyName(name)}`
}
