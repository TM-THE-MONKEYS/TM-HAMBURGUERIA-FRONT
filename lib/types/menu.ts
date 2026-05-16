export type MenuItem = {
  name: string
  price: string
  description: string
  spiceLevel?: number
  image?: string
}

export type SideOrSnackItem = {
  name: string
  image: string
  prices: string
  featured?: boolean
}

export type FriedChickenItem = {
  name: string
  image: string
  prices: string
}

export type DipItem = {
  name: string
  price: string
}
