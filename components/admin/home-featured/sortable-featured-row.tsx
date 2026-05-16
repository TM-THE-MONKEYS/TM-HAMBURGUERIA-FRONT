"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical, Trash, Upload } from "lucide-react"
import type { CatalogProduct } from "@/lib/catalog/product-catalog"
import type { HomeFeaturedBadge, HomeFeaturedItemPersisted } from "@/lib/home-featured/types"

type Props = {
  row: HomeFeaturedItemPersisted
  catalogProduct?: CatalogProduct
  onToggleActive: (key: string) => void
  onBadgeChange: (key: string, badge: HomeFeaturedBadge) => void
  onPatchRow: (productKey: string, patch: Partial<HomeFeaturedItemPersisted>) => void
  onRemove: (key: string) => void
  onClearCustomImage: (key: string) => void
  onUploadCustomImage: (key: string, file: File) => Promise<void>
  uploadBusyKey: string | null
}

export function SortableFeaturedRow({
  row,
  catalogProduct,
  onToggleActive,
  onBadgeChange,
  onPatchRow,
  onRemove,
  onClearCustomImage,
  onUploadCustomImage,
  uploadBusyKey,
}: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: row.productKey })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.85 : 1,
  }

  const displayName = catalogProduct?.name ?? row.productKey
  const baseImage = catalogProduct?.image ?? "/placeholder.svg"
  const preview = row.customImageUrl || baseImage
  const catalogPrice = catalogProduct?.priceLabel ?? "—"
  const promoMode = row.promoActive

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:flex-row md:items-start"
    >
      <button
        type="button"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-primary"
        aria-label="Arrastar para reordenar"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-5 w-5" />
      </button>

      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={preview} alt="" className="h-full w-full object-contain p-1" />
      </div>

      <div className="min-w-0 flex-1 space-y-2">
        <p className="truncate font-bold text-foreground">{displayName}</p>
        <p className="truncate text-xs text-muted-foreground">{row.productKey}</p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={row.active}
              onChange={() => onToggleActive(row.productKey)}
              className="h-4 w-4 accent-primary"
            />
            Ativo na home
          </label>
          <label className="text-sm text-muted-foreground">
            Selo:{" "}
            <select
              value={row.badge}
              onChange={(e) => onBadgeChange(row.productKey, e.target.value as HomeFeaturedBadge)}
              className="ml-1 rounded-md border border-input bg-background px-2 py-1 text-sm text-foreground"
            >
              <option value="none">Nenhum</option>
              <option value="promo">Promoção</option>
              <option value="bestseller">Mais vendido</option>
            </select>
          </label>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold hover:border-primary">
            <Upload className="h-3.5 w-3.5" />
            {uploadBusyKey === row.productKey ? "Enviando…" : "Substituir imagem"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploadBusyKey === row.productKey}
              onChange={async (e) => {
                const f = e.target.files?.[0]
                e.target.value = ""
                if (f) await onUploadCustomImage(row.productKey, f)
              }}
            />
          </label>
          {row.customImageUrl && (
            <button
              type="button"
              onClick={() => onClearCustomImage(row.productKey)}
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground hover:border-primary hover:text-primary"
            >
              Usar imagem do cardápio
            </button>
          )}
        </div>

        <fieldset className="mt-3 space-y-3 rounded-lg border border-border/80 bg-background/50 p-3">
          <legend className="px-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
            Preço na vitrine
          </legend>
          <p className="text-xs text-muted-foreground">
            Referência do catálogo: <span className="font-medium text-foreground">{catalogPrice}</span>
          </p>
          <label className="block text-xs font-semibold text-foreground">
            Preço exibido (texto livre, opcional)
            <input
              type="text"
              disabled={promoMode}
              value={row.priceLabelOverride ?? ""}
              placeholder="Ex.: R$ 42,90"
              onChange={(e) => {
                const v = e.target.value
                onPatchRow(row.productKey, { priceLabelOverride: v === "" ? null : v })
              }}
              className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
            <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
              Vazio = usa o preço do catálogo. Ignorado se a promoção abaixo estiver ativa com os dois valores.
            </span>
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <input
              type="checkbox"
              className="h-4 w-4 accent-primary"
              checked={row.promoActive}
              onChange={(e) => {
                const on = e.target.checked
                if (on) {
                  onPatchRow(row.productKey, {
                    promoActive: true,
                    promoPriceLabel: row.promoPriceLabel ?? "",
                    originalPriceLabel: row.originalPriceLabel ?? "",
                  })
                } else {
                  onPatchRow(row.productKey, {
                    promoActive: false,
                    promoPriceLabel: null,
                    originalPriceLabel: null,
                  })
                }
              }}
            />
            Promoção (original tachado + preço promocional)
          </label>
          {row.promoActive ? (
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="text-xs font-semibold text-foreground">
                Preço original
                <input
                  type="text"
                  value={row.originalPriceLabel ?? ""}
                  placeholder="Ex.: R$ 48,90"
                  onChange={(e) =>
                    onPatchRow(row.productKey, {
                      originalPriceLabel: e.target.value ? e.target.value : null,
                    })
                  }
                  className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm"
                />
              </label>
              <label className="text-xs font-semibold text-foreground">
                Preço promocional
                <input
                  type="text"
                  value={row.promoPriceLabel ?? ""}
                  placeholder="Ex.: R$ 39,90"
                  onChange={(e) =>
                    onPatchRow(row.productKey, {
                      promoPriceLabel: e.target.value ? e.target.value : null,
                    })
                  }
                  className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1.5 text-sm"
                />
              </label>
            </div>
          ) : null}
        </fieldset>
      </div>

      <button
        type="button"
        onClick={() => onRemove(row.productKey)}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-destructive/30 text-destructive hover:bg-destructive/10"
        aria-label={`Remover ${displayName} da vitrine`}
      >
        <Trash className="h-4 w-4" />
      </button>
    </div>
  )
}
