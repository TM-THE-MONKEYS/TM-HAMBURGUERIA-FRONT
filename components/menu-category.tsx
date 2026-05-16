"use client"

import Link from "next/link"
import { FireFlame } from "iconoir-react"
import Image from "next/image"
import type { MenuItem } from "@/lib/types/menu"

interface MenuCategoryProps {
  items: MenuItem[]
}

export function MenuCategory({ items }: MenuCategoryProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
      {items.map((item) => (
        <div key={item.name} className="group relative">
          {item.image && (
            <div className="relative w-full aspect-square mb-6">
              <div className="absolute -top-4 -right-4 z-20 bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-2xl group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl font-black">{item.price}</span>
              </div>

              <div className="relative w-full h-full group-hover:-translate-y-2 transition-transform duration-500">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)] group-hover:drop-shadow-[0_30px_80px_rgba(0,0,0,0.5)] transition-all duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ filter: "drop-shadow(0 10px 30px rgba(251, 191, 36, 0.3))" }}
                />
              </div>
            </div>
          )}

          <div className="text-center px-2">
            <h3 className="text-2xl lg:text-3xl font-black text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors">
              {item.name}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
              {item.description}
            </p>

            {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
              <div className="flex items-center justify-center gap-1 mt-2 mb-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <FireFlame
                    key={i}
                    className={`w-5 h-5 ${i < item.spiceLevel! ? "text-red-500 fill-red-500" : "text-muted"}`}
                  />
                ))}
              </div>
            )}

            <Link
              href="/#cardapio-delivery"
              className="inline-flex w-full max-w-[14rem] items-center justify-center rounded-2xl border-2 border-primary/40 bg-primary/10 px-4 py-3 text-sm font-black uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              Pedir online
            </Link>
          </div>
        </div>
      ))}
    </div>
  )
}
