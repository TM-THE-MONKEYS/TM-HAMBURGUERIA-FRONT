"use client"

import { Phone, MapPin } from "iconoir-react"
import { useScrollPast } from "@/hooks/use-scroll-past"
import { siteConfig } from "@/lib/site-config"

export function StickyCTA() {
  const isVisible = useScrollPast(300)

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary border-t-4 border-amber-600 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-primary-foreground text-center sm:text-left">
            <img
              src="/graphics/truck.svg"
              alt=""
              className="h-8 w-8 object-contain hidden md:block shrink-0"
              aria-hidden
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 text-sm">
              <span className="font-bold">{siteConfig.scheduleHeadline}</span>
              <span className="hidden sm:inline" aria-hidden>
                •
              </span>
              <span className="hidden sm:inline">
                {siteConfig.address.district}, {siteConfig.address.city}
              </span>
              <span className="sm:hidden text-primary-foreground/90">{siteConfig.scheduleDetail}</span>
            </div>
            <MapPin className="w-4 h-4 shrink-0 hidden sm:block" aria-hidden />
          </div>

          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="group flex items-center gap-2 px-6 py-2.5 bg-primary-foreground text-primary font-black tracking-wider rounded-lg hover:scale-105 transition-transform shadow-lg"
          >
            <Phone className="w-5 h-5 animate-pulse shrink-0" aria-hidden />
            <span>LIGAR AGORA</span>
          </a>
        </div>
      </div>
    </div>
  )
}
