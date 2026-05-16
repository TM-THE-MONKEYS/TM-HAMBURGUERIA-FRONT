import type { Metadata } from "next"
import { AdminHubView } from "@/components/admin/admin-hub-view"

export const metadata: Metadata = {
  title: "Painel administrativo",
  description: "Central de gestão — The Monkeys Burger.",
}

export default function AdminHubPage() {
  return <AdminHubView />
}
