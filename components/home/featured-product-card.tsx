export type FeaturedProductCardProps = {
  name: string
  priceLabel: string
  /** Exibido tachado acima do preço principal (promoção). */
  originalPriceLabel?: string | null
  description: string
  image: string
  badge: "none" | "promo" | "bestseller"
  /** Preview compacto (painel admin) */
  compact?: boolean
}

const badgeLabel: Record<"promo" | "bestseller", string> = {
  promo: "Promoção",
  bestseller: "Mais vendido",
}

export function FeaturedProductCard({
  name,
  priceLabel,
  originalPriceLabel,
  description,
  image,
  badge,
  compact,
}: FeaturedProductCardProps) {
  const showStrike = Boolean(originalPriceLabel?.trim())

  return (
    <article
      className={`group relative flex flex-col rounded-2xl border border-border bg-card overflow-hidden ${
        compact ? "shadow-sm" : "shadow-lg hover:border-primary/40 transition-colors"
      }`}
    >
      <div className={`relative w-full ${compact ? "aspect-[4/3]" : "aspect-square"} bg-secondary/40`}>
        {badge !== "none" && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-black uppercase tracking-wide text-primary-foreground shadow">
            {badgeLabel[badge]}
          </span>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="flex flex-1 flex-col p-4 text-center">
        <h3 className="font-black text-lg text-foreground tracking-tight group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="mt-1 flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5">
          {showStrike ? (
            <p className="text-sm font-bold text-muted-foreground line-through decoration-2 decoration-muted-foreground/80">
              {originalPriceLabel}
            </p>
          ) : null}
          <p className="text-primary font-black text-xl leading-tight">{priceLabel}</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>
      </div>
    </article>
  )
}
