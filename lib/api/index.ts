export { getPublicApiUrl, isApiUrlConfigured, requirePublicApiUrl } from "@/lib/api/config"
export { ApiError, formatFastApiDetail } from "@/lib/api/errors"
export { getBearerTokenFromLoginResponse } from "@/lib/api/token"
export { getUserIdFromAccessToken } from "@/lib/api/jwt"
export {
  getStoredAccessToken,
  getStoredRefreshToken,
  getStoredUserId,
  setStoredSession,
  setStoredUserIdOnly,
  clearStoredSession,
} from "@/lib/api/storage"
export { apiRequest } from "@/lib/api/client"
export * from "@/lib/api/types"
export {
  loginJson,
  persistSessionFromLoginResponse,
  criarConta,
  persistUserIdAfterRegister,
  refreshAccessToken,
  fetchAuthMe,
  logoutClientSession,
  type LoginCredentials,
  type CriarContaInput,
} from "@/lib/api/services/auth"
export { fetchCardapio, fetchCardapioProduto } from "@/lib/api/services/cardapio"
export {
  criarPedido,
  listarPedidos,
  visualizarPedido,
  adicionarItemPedido,
  removerItemPedido,
  cancelarPedido,
} from "@/lib/api/services/pedidos"
export {
  adminListIngredientes,
  adminCreateIngrediente,
  adminUpdateIngrediente,
  adminDeleteIngrediente,
  adminListCardapio,
  adminCreateProduto,
  adminUpdateProduto,
  adminDeleteProduto,
  adminListPedidos,
  adminUpdatePedidoStatus,
  type AdminAtualizarStatusResponse,
} from "@/lib/api/services/admin-hamburgueria"
export { parsePedidoIdFromCriarPedidoMensagem, extractPedidoIdFromCriarPedidoResponse } from "@/lib/api/pedidos-parse"
