import type { Metadata } from "next"
import { AdminProdutosHome } from "@/components/admin/home-featured/admin-produtos-home"

export const metadata: Metadata = {
  title: "Destaques da home",
  description: "Gerenciar produtos exibidos na página inicial — The Monkeys Burger.",
}

export default function AdminProdutosHomePage() {
  return <AdminProdutosHome />
}
