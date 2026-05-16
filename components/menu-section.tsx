"use client"

import { useState } from "react"
import Link from "next/link"
import { MenuCategory } from "./menu-category"
import {
  appetizerItems,
  dipItems,
  friedChickenItems,
  menuCategories,
  menuItemsByCategory,
  type MenuCategoryId,
} from "@/lib/menu-config"

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("beef")

  return (
    <section id="menu" className="py-20 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-black text-primary tracking-tighter mb-4">
            NOSSOS HAMBÚRGUERES
          </h2>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto font-medium">
            Blend artesanal, frango crocante e ingredientes frescos — tudo com a pegada The Monkeys Burger.
          </p>
        </div>

        <div className="mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-amber-400 to-primary opacity-20 animate-pulse" />
          <div className="relative p-8 text-center border-4 border-primary rounded-3xl bg-card">
            <p className="text-3xl md:text-5xl font-black text-primary tracking-tight mb-2">COMBO DO MACACO</p>
            <p className="text-xl md:text-2xl font-bold text-foreground">
              Hambúrguer + batata + bebida por <span className="text-primary">apenas R$ 39,90</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {menuCategories.map((category) => {
            const Icon = category.icon
            return (
              <button
                type="button"
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`group flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-lg tracking-tight transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/50 scale-105"
                    : "bg-card border-2 border-border text-foreground hover:border-primary/50 hover:scale-105"
                }`}
              >
                <Icon className="w-6 h-6 shrink-0" aria-hidden />
                <span>{category.label}</span>
              </button>
            )
          })}
        </div>

        <MenuCategory items={menuItemsByCategory[activeCategory]} />

        <div className="mt-24 space-y-16">
          <div>
            <h3 className="text-4xl md:text-5xl font-black text-primary mb-12 tracking-tighter text-center">
              ENTRADAS & ACOMPANHAMENTOS
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {appetizerItems.map((item) => (
                <div key={item.name} className="group relative cursor-pointer">
                  <div className="relative w-full aspect-square mb-4 group-hover:-translate-y-2 transition-transform duration-500">
                    <div className="absolute bottom-2 left-2 z-20 group-hover:scale-110 transition-transform duration-300">
                      <img
                        className="h-10 w-10 md:h-12 md:w-12 drop-shadow-lg"
                      />
                    </div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.3)] group-hover:drop-shadow-[0_20px_60px_rgba(0,0,0,0.4)] transition-all duration-500"
                      style={{ filter: "drop-shadow(0 8px 20px rgba(251, 191, 36, 0.2))" }}
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-black text-foreground mb-2 tracking-tight group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <p className={`font-bold ${item.featured ? "text-2xl text-primary" : "text-sm text-primary"}`}>
                      {item.prices}
                    </p>
                    <Link
                      href="/#cardapio-delivery"
                      className="mt-3 inline-flex w-full max-w-[12rem] items-center justify-center rounded-xl border-2 border-primary/40 bg-primary/10 py-2.5 text-xs font-black uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
                    >
                      Pedir online
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-4xl md:text-5xl font-black text-primary mb-12 tracking-tighter text-center">
              FRANGO CROCANTE
            </h3>
            <div className="grid sm:grid-cols-2 gap-12">
              {friedChickenItems.map((item) => (
                <div key={item.name} className="group relative cursor-pointer">
                  <div className="relative w-full aspect-video mb-6 group-hover:-translate-y-2 transition-transform duration-500">
                    <div className="absolute bottom-2 left-2 z-20 group-hover:scale-110 transition-transform duration-300">
                      <img
                        className="h-12 w-12 md:h-14 md:w-14 drop-shadow-lg"
                      />
                    </div>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)] group-hover:drop-shadow-[0_25px_70px_rgba(0,0,0,0.4)] transition-all duration-500"
                      style={{ filter: "drop-shadow(0 10px 25px rgba(251, 191, 36, 0.25))" }}
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="text-2xl lg:text-3xl font-black text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-lg font-bold text-primary">{item.prices}</p>
                    <Link
                      href="/#cardapio-delivery"
                      className="mt-3 inline-flex w-full max-w-[12rem] items-center justify-center rounded-xl border-2 border-primary/40 bg-primary/10 py-2.5 text-xs font-black uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
                    >
                      Pedir online
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-4xl md:text-5xl font-black text-primary mb-12 tracking-tighter text-center">
            MOLHOS & EXTRAS
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {dipItems.map((dip) => (
              <div key={dip.name} className="group cursor-pointer">
                <div className="relative w-full aspect-square mb-3">
                  <img
                    src="/graphics/dips.svg"
                    alt={`Ilustração do molho ${dip.name}`}
                    className="w-full h-full object-contain group-hover:-translate-y-1 transition-transform duration-300"
                  />
                </div>
                <div className="text-center">
                  <p className="text-foreground font-bold text-sm mb-1 group-hover:text-primary transition-colors">
                    {dip.name}
                  </p>
                  <p className="text-primary font-black text-lg">{dip.price}</p>
                  <Link
                    href="/#cardapio-delivery"
                    className="mt-2 flex w-full items-center justify-center rounded-lg border border-primary/35 bg-primary/10 py-2 text-[10px] font-black uppercase tracking-wide text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    Pedir online
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
