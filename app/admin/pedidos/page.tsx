import type { Metadata } from "next"
import { AdminPedidosView } from "@/components/admin/admin-pedidos-view"

export const metadata: Metadata = {
  title: "Pedidos — Admin",
  description: "Gestão de pedidos na API — The Monkeys Burger.",
}

export default function AdminPedidosPage() {
  return <AdminPedidosView />
}
