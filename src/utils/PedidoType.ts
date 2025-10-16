import type { BoloType } from "./BoloType"
import type { ClienteType } from "./ClienteType"

export type PedidoType = {
  id: number
  clienteId: string
  boloId: number
  bolo: BoloType
  cliente: ClienteType
  mensagem: string
  resposta?: string | null
  createdAt: string
  updatedAt?: string | null
}
