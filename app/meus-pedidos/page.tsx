import type { Metadata } from "next"
import { MeusPedidosView } from "./meus-pedidos-view"

export const metadata: Metadata = {
  title: "Meus pedidos",
  description: "Pedidos vinculados à sua conta na API de delivery.",
}

export default function MeusPedidosPage() {
  return <MeusPedidosView />
}
