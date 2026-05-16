/** POST /auth/login (JSON) — resposta 200 */
export type LoginJsonResponse = {
  mensagem: string
  token: string
  refresh_token: string
  token_type: string
}

/** POST /auth/login-form — resposta 200 */
export type LoginFormResponse = {
  access_token: string
  token_type: string
}

/** POST /auth/criar_conta — resposta 200 */
export type CriarContaResponse = {
  mensagem: string
  usuario: {
    id: number
    nome: string
    email: string
    admin: boolean
  }
}

/** GET /auth/refresh_token — resposta 200 */
export type RefreshTokenResponse = {
  mensagem: string
  token: string
  token_type: string
}

/** POST /pedidos/pedido — resposta 201 */
export type CriarPedidoResponse = {
  mensagem: string
  pedido_id?: number
  status?: string
}

/** Body POST /pedidos/pedido/adicionar_item/{pedido_id} */
export type ItemPedidoCreateBody = {
  produto_id: number
  quantidade: number
  ingredientes_remover: number[]
}

/** GET /auth/me — perfil do usuário autenticado (Bearer). */
export type AuthMeResponse = {
  id: number
  nome: string
  email: string
  admin: boolean
  ativo: boolean
}

/** Erro padrão FastAPI */
export type FastApiErrorBody = {
  detail?: string | string[] | Record<string, unknown>
}

/** Ingrediente em respostas de cardápio / pedido */
export type IngredienteCardapio = {
  id: number
  nome: string
  categoria?: string | null
}

/** Produto público (GET /cardapio) */
export type CardapioProduto = {
  id: number
  nome: string
  descricao?: string | null
  preco: number
  disponivel: boolean
  ingredientes: IngredienteCardapio[]
}

/** Item dentro de um pedido (GET /pedidos/listar, /visualizar) */
export type ItemPedidoApi = {
  id: number
  quantidade: number
  preco_unitario: number
  produto: CardapioProduto
  ingredientes_removidos: IngredienteCardapio[]
}

export type PedidoResumoApi = {
  id: number
  status: string
  preco: number
  itens: ItemPedidoApi[]
}

/** POST /admin/ingredientes */
export type IngredienteCreateBody = {
  nome: string
  categoria?: string | null
}

/** POST /admin/cardapio */
export type ProdutoCreateBody = {
  nome: string
  descricao?: string | null
  preco: number
  disponivel?: boolean
  ingrediente_ids?: number[]
}

/** PUT /admin/cardapio/{id} */
export type ProdutoUpdateBody = {
  nome?: string | null
  descricao?: string | null
  preco?: number | null
  disponivel?: boolean | null
  ingrediente_ids?: number[] | null
}
