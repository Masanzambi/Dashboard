export interface KPIs {
  receita_total: number
  receita_variacao: number
  usuarios_ativos: number
  usuarios_variacao: number
  taxa_conversao: number
  conversao_variacao: number
  ticket_medio: number
  ticket_variacao: number
  pedidos_hoje: number
  pedidos_variacao: number
  tempo_resposta_ms: number
  tempo_variacao: number
}

export interface VendaMensal {
  mes: string
  vendas: number
  meta: number
  lucro: number
}

export interface TrafegoSemanal {
  dia: string
  visitantes: number
  paginas_vistas: number
  taxa_rejeicao: number
}

export interface Produto {
  nome: string
  valor: number
  cor: string
}

export interface MetricaTempoReal {
  hora: string
  requisicoes: number
  latencia: number
  erros: number
}

export interface Atividade {
  tipo: "venda" | "usuario" | "alerta" | "sistema"
  descricao: string
  tempo: string
}

export interface Servidor {
  nome: string
  cpu: number
  memoria: number
  disco: number
  status: "online" | "alerta" | "offline"
}

export interface DashboardData {
  vendas_mensal: VendaMensal[]
  trafego_semanal: TrafegoSemanal[]
  produtos: Produto[]
  tempo_real: MetricaTempoReal[]
  kpis: KPIs
  atividades: Atividade[]
  servidores: Servidor[]
  atualizado_em: string
}
