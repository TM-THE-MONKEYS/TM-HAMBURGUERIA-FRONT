import type { FastApiErrorBody } from "@/lib/api/types"

export class ApiError extends Error {
  readonly status: number
  readonly detail: string

  constructor(status: number, detail: string) {
    super(detail)
    this.name = "ApiError"
    this.status = status
    this.detail = detail
  }
}

export function formatFastApiDetail(body: FastApiErrorBody): string {
  const d = body.detail
  if (typeof d === "string") return d
  if (Array.isArray(d)) return d.map(String).join(", ")
  if (d && typeof d === "object") return JSON.stringify(d)
  return "Erro na requisição"
}
