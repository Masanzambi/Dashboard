import { NextResponse } from "next/server"

// Dados inline gerados pelo script Python
const dashboardData = {
  vendas_mensal: [
    { mes: "Jan", vendas: 12246, meta: 14080, lucro: 4051 },
    { mes: "Fev", vendas: 14729, meta: 14960, lucro: 4639 },
    { mes: "Mar", vendas: 16759, meta: 15840, lucro: 5397 },
    { mes: "Abr", vendas: 14668, meta: 16720, lucro: 4758 },
    { mes: "Mai", vendas: 18088, meta: 17600, lucro: 6632 },
    { mes: "Jun", vendas: 18543, meta: 18480, lucro: 6775 },
    { mes: "Jul", vendas: 17283, meta: 19360, lucro: 5785 },
    { mes: "Ago", vendas: 19233, meta: 20240, lucro: 7366 },
    { mes: "Set", vendas: 20478, meta: 21120, lucro: 7005 },
    { mes: "Out", vendas: 19759, meta: 22000, lucro: 7614 },
    { mes: "Nov", vendas: 23966, meta: 22880, lucro: 7710 },
    { mes: "Dez", vendas: 23009, meta: 23760, lucro: 8068 },
  ],
  trafego_semanal: [
    { dia: "Seg", visitantes: 4376, paginas_vistas: 14784, taxa_rejeicao: 37.2 },
    { dia: "Ter", visitantes: 7579, paginas_vistas: 30705, taxa_rejeicao: 29.1 },
    { dia: "Qua", visitantes: 6727, paginas_vistas: 20722, taxa_rejeicao: 44.8 },
    { dia: "Qui", visitantes: 5724, paginas_vistas: 22092, taxa_rejeicao: 31.5 },
    { dia: "Sex", visitantes: 3925, paginas_vistas: 11697, taxa_rejeicao: 52.3 },
    { dia: "Sab", visitantes: 5674, paginas_vistas: 25397, taxa_rejeicao: 26.8 },
    { dia: "Dom", visitantes: 3028, paginas_vistas: 9651, taxa_rejeicao: 48.7 },
  ],
  produtos: [
    { nome: "Eletronicos", valor: 35, cor: "hsl(220, 70%, 55%)" },
    { nome: "Vestuario", valor: 25, cor: "hsl(165, 60%, 50%)" },
    { nome: "Alimentos", valor: 18, cor: "hsl(45, 80%, 55%)" },
    { nome: "Servicos", valor: 12, cor: "hsl(280, 60%, 55%)" },
    { nome: "Outros", valor: 10, cor: "hsl(15, 70%, 55%)" },
  ],
  tempo_real: generateTempoReal(),
  kpis: {
    receita_total: 847250.0,
    receita_variacao: 12.5,
    usuarios_ativos: 24853,
    usuarios_variacao: 8.3,
    taxa_conversao: 3.42,
    conversao_variacao: -0.8,
    ticket_medio: 156.8,
    ticket_variacao: 5.2,
    pedidos_hoje: 1247,
    pedidos_variacao: 15.3,
    tempo_resposta_ms: 142,
    tempo_variacao: -12.1,
  },
  atividades: [
    { tipo: "venda", descricao: "Nova venda #4521 - R$ 1.250,00", tempo: "2 min atras" },
    { tipo: "usuario", descricao: "Novo usuario registrado - Maria S.", tempo: "5 min atras" },
    { tipo: "alerta", descricao: "Pico de trafego detectado - +45%", tempo: "12 min atras" },
    { tipo: "venda", descricao: "Nova venda #4520 - R$ 830,00", tempo: "18 min atras" },
    { tipo: "sistema", descricao: "Backup automatico concluido", tempo: "25 min atras" },
    { tipo: "usuario", descricao: "Novo usuario registrado - Carlos R.", tempo: "32 min atras" },
    { tipo: "alerta", descricao: "Estoque baixo - Produto SKU-892", tempo: "45 min atras" },
    { tipo: "venda", descricao: "Nova venda #4519 - R$ 2.100,00", tempo: "1h atras" },
  ],
  servidores: [
    { nome: "Servidor 01", cpu: 55.2, memoria: 62.4, disco: 41.8, status: "online" },
    { nome: "Servidor 02", cpu: 38.7, memoria: 51.3, disco: 35.2, status: "online" },
    { nome: "Servidor 03", cpu: 78.4, memoria: 88.1, disco: 67.5, status: "alerta" },
  ],
}

function generateTempoReal() {
  const data = []
  const now = new Date()
  for (let i = 23; i >= 0; i--) {
    const hora = new Date(now.getTime() - i * 60 * 60 * 1000)
    const h = hora.getHours()
    let fator = 1.0
    if (h >= 9 && h <= 18) fator = 2.5
    else if (h >= 7 && h <= 21) fator = 1.5

    const requisicoes = Math.floor((Math.random() * 400 + 100) * fator)
    data.push({
      hora: `${String(h).padStart(2, "0")}:00`,
      requisicoes,
      latencia: Math.round((Math.random() * 205 + 45) / fator * 10) / 10,
      erros: Math.floor(Math.random() * requisicoes * 0.02),
    })
  }
  return data
}

export async function GET() {
  // Simular atualização leve dos dados em tempo real
  const data = {
    ...dashboardData,
    tempo_real: generateTempoReal(),
    kpis: {
      ...dashboardData.kpis,
      usuarios_ativos: dashboardData.kpis.usuarios_ativos + Math.floor(Math.random() * 100 - 50),
      pedidos_hoje: dashboardData.kpis.pedidos_hoje + Math.floor(Math.random() * 10),
      tempo_resposta_ms: dashboardData.kpis.tempo_resposta_ms + Math.floor(Math.random() * 20 - 10),
    },
    atualizado_em: new Date().toISOString(),
  }

  return NextResponse.json(data)
}
