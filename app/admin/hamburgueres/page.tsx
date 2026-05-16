import type { Metadata } from "next"
import { AdminHamburgueresView } from "@/components/admin/admin-hamburgueres-view"

export const metadata: Metadata = {
  title: "Cardápio API",
  description: "Gerenciar ingredientes e hambúrgueres no backend — The Monkeys Burger.",
}

export default function AdminHamburgueresPage() {
  return <AdminHamburgueresView />
}
