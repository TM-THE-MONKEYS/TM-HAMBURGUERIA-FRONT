import type { ComponentType } from "react"
import { PizzaSlice as BurgerIcon, CoffeeCup, Leaf, FireFlame as Flame } from "iconoir-react"
import type { DipItem, FriedChickenItem, MenuItem, SideOrSnackItem } from "@/lib/types/menu"

export type MenuCategoryId = "beef" | "chicken" | "veggie" | "drinks"

export type MenuCategoryConfig = {
  id: MenuCategoryId
  label: string
  icon: ComponentType<{ className?: string }>
}

export const menuCategories: MenuCategoryConfig[] = [
  { id: "beef", label: "Hambúrguer de carne", icon: BurgerIcon },
  { id: "chicken", label: "Hambúrguer de frango", icon: Flame },
  { id: "veggie", label: "Vegetariano", icon: Leaf },
  { id: "drinks", label: "Bebidas", icon: CoffeeCup },
]

export const menuItemsByCategory: Record<MenuCategoryId, MenuItem[]> = {
  beef: [
    {
      name: "Cheesy Buffalo",
      price: "R$ 42,90",
      description:
        "Pão brioche, blend bovino artesanal 140 g, queijo, molho da casa, picles, cebola roxa, tomate e alface americana.",
      spiceLevel: 3,
      image: "/burgers/beef/Cheesy-Buffalo_10,50euros.webp",
    },
    {
      name: "Angry Bull",
      price: "R$ 48,90",
      description:
        "Pão brioche, blend 140 g, queijo, molho chili com cheddar, jalapeño, picles, cebola roxa e alface.",
      spiceLevel: 3,
      image: "/burgers/beef/Angry-Bull_12euros.webp",
    },
    {
      name: "Smokie Beefy BBQ",
      price: "R$ 52,90",
      description:
        "Pão brioche, blend 140 g, queijo, molho da casa, picles, anéis de cebola, cebola caramelizada, barbecue, tomate e alface.",
      spiceLevel: 3,
      image: "/burgers/beef/Smookie-Beefy-BBQ_13euros.webp",
    },
    {
      name: "Blazing Nacho Beef",
      price: "R$ 52,90",
      description:
        "Pão brioche, blend 140 g, queijo, molho da casa, picles, jalapeño, nachos, molho sriracha, tomate e alface.",
      spiceLevel: 3,
      image: "/burgers/beef/Blazing-Nacho-Beef_13euros.webp",
    },
    {
      name: "Cheese Burger",
      price: "R$ 32,90",
      description:
        "Pão brioche, blend 140 g, queijo, molho da casa, picles, cebola roxa, tomate e alface americana.",
      spiceLevel: 1,
      image: "/burgers/beef/Cheese-Burger_7euros.webp",
    },
  ],
  chicken: [
    {
      name: "Crunchy Chicken",
      price: "R$ 36,90",
      description: "Pão brioche, tiras de frango empanado, queijo, molho da casa e alface.",
      spiceLevel: 2,
      image: "/burgers/chicken/Chrunchy-Chicken_8,50euros.webp",
    },
    {
      name: "Loaded Crunchy",
      price: "R$ 38,90",
      description:
        "Pão brioche, tiras de frango, queijo, molho da casa, tomate, cebola roxa, picles e alface.",
      spiceLevel: 2,
      image: "/burgers/chicken/Loaded-Chrunchy_9euros.webp",
    },
    {
      name: "Crispy Ringer",
      price: "R$ 42,90",
      description:
        "Pão brioche, tiras de frango, queijo, molho da casa, anéis de cebola, cebola roxa, tomate e alface.",
      spiceLevel: 2,
      image: "/burgers/chicken/Crispy-Ringer_10euros.webp",
    },
    {
      name: "Mexican Cracker",
      price: "R$ 46,90",
      description:
        "Pão brioche, tiras de frango, queijo, molho da casa, jalapeño, picles, nachos, molho sriracha, cebola e alface.",
      spiceLevel: 2,
      image: "/burgers/chicken/Mexican-Cracker_11euros.webp",
    },
    {
      name: "Flip Chicken Burger",
      price: "R$ 28,90",
      description: "Pão brioche, tiras de frango, queijo, molho da casa e alface.",
      spiceLevel: 1,
      image: "/burgers/chicken/Flip-Chicken-Burger_6euros.webp",
    },
    {
      name: "Monkey Bomber",
      price: "R$ 52,90",
      description:
        "Pão brioche, tiras de frango, queijo, nuggets chili com cheddar, molho chili com cheddar, cebola, jalapeño e alface.",
      spiceLevel: 2,
      image: "/burgers/chicken/Foodie-Bomber-13euros.webp",
    },
  ],
  veggie: [
    {
      name: "Plant Power",
      price: "R$ 38,90",
      description: "Pão brioche, falafel, queijo, molho da casa, picles, alface, cebola roxa e tomate.",
      spiceLevel: 0,
    },
    {
      name: "Veggie BBQ",
      price: "R$ 46,90",
      description:
        "Pão brioche, falafel, queijo, molho da casa, picles, anéis de cebola, cebola caramelizada, barbecue, tomate e alface.",
      spiceLevel: 0,
    },
  ],
  drinks: [
    {
      name: "Coca-Cola",
      price: "R$ 8,90",
      description: "Lata 350 ml",
      image: "/graphics/cold drinks sprite cola fanta.svg",
    },
    {
      name: "Coca-Cola Zero",
      price: "R$ 8,90",
      description: "Lata 350 ml",
      image: "/graphics/cold drinks sprite cola fanta.svg",
    },
    {
      name: "Fanta",
      price: "R$ 8,90",
      description: "Lata 350 ml",
      image: "/graphics/cold drinks sprite cola fanta.svg",
    },
    {
      name: "Sprite",
      price: "R$ 8,90",
      description: "Lata 350 ml",
      image: "/graphics/cold drinks sprite cola fanta.svg",
    },
    {
      name: "Suco Capri-Sun",
      price: "R$ 6,90",
      description: "200 ml",
      image: "/graphics/caprisun.svg",
    },
    {
      name: "Água mineral",
      price: "R$ 7,90",
      description: "500 ml",
      image: "/graphics/water.svg",
    },
    {
      name: "Mezzo Mix",
      price: "R$ 8,90",
      description: "Lata 350 ml",
      image: "/graphics/cold drinks sprite cola fanta.svg",
    },
    {
      name: "Red Bull",
      price: "R$ 14,90",
      description: "Lata 250 ml",
      image: "/graphics/redbull.svg",
    },
  ],
}

export const appetizerItems: SideOrSnackItem[] = [
  {
    name: "Nuggets chili com cheddar",
    image: "/Appetizers/Chilli-Cheese-Nuggets.webp",
    prices: "6 un. — R$ 26,90 • 10 un. — R$ 39,90 • 16 un. — R$ 54,90",
  },
  {
    name: "Palitos de mussarela",
    image: "/Appetizers/Mozarella-Sticks.webp",
    prices: "4 un. — R$ 26,90 • 8 un. — R$ 46,90 • 14 un. — R$ 72,90",
  },
  {
    name: "Anéis de cebola",
    image: "/Appetizers/Onion-Rings.webp",
    prices: "6 un. — R$ 21,90 • 12 un. — R$ 38,90 • 24 un. — R$ 64,90",
  },
  {
    name: "Porção de batatas fritas",
    image: "/Appetizers/Pommes_3,5euros.webp",
    prices: "R$ 18,90",
    featured: true,
  },
]

export const friedChickenItems: FriedChickenItem[] = [
  {
    name: "Asas de frango",
    image: "/Fried-Chicken/Chicken-Wings.webp",
    prices: "6 un. — R$ 38,90 • 10 un. — R$ 54,90 • 20 un. — R$ 98,90",
  },
  {
    name: "Tiras de frango",
    image: "/Fried-Chicken/Chicken-Stripes.webp",
    prices: "3 un. — R$ 32,90 • 6 un. — R$ 58,90 • 9 un. — R$ 82,90",
  },
]

export const dipItems: DipItem[] = [
  { name: "Maionese", price: "R$ 2,90" },
  { name: "Ketchup", price: "R$ 2,90" },
  { name: "Alho temperado", price: "R$ 4,90" },
  { name: "Barbecue defumado", price: "R$ 4,90" },
  { name: "Super curry", price: "R$ 4,90" },
  { name: "Chili flamejante", price: "R$ 4,90" },
  { name: "Volcano defumado", price: "R$ 4,90" },
  { name: "Sweet chili", price: "R$ 4,90" },
  { name: "Cheddar picante", price: "R$ 4,90" },
  { name: "Molho signature The Monkeys", price: "R$ 4,90" },
]
