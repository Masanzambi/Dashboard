"use client"

import { Card, CardContent } from "@/components/ui/card"
import type { KPIs } from "@/lib/types"
import { useAnimatedNumber } from "@/hooks/use-animated-number"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Zap,
  BarChart3,
  Clock,
} from "lucide-react"

interface KPICardProps {
  titulo: string
  valor: number
  variacao: number
  formato: "moeda" | "numero" | "percentual" | "ms"
  icone: React.ReactNode
}

function KPICard({ titulo, valor, variacao, formato, icone }: KPICardProps) {
  const animatedValue = useAnimatedNumber(valor)

  const formatarValor = (v: number) => {
    switch (formato) {
      case "moeda":
        return `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`
      case "numero":
        return v.toLocaleString("pt-BR", { maximumFractionDigits: 0 })
      case "percentual":
        return `${v.toFixed(2)}%`
      case "ms":
        return `${Math.round(v)}ms`
    }
  }

  const positivo = variacao >= 0
  const isInvertido = formato === "ms"
  const corVariacao = isInvertido
    ? positivo
      ? "text-red-400"
      : "text-emerald-400"
    : positivo
      ? "text-emerald-400"
      : "text-red-400"

  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/30 transition-colors">
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm">{titulo}</span>
            <span className="text-2xl font-bold tracking-tight font-mono text-foreground">
              {formatarValor(animatedValue)}
            </span>
            <div className={`flex items-center gap-1 text-xs ${corVariacao}`}>
              {(isInvertido ? !positivo : positivo) ? (
                <TrendingUp className="size-3" />
              ) : (
                <TrendingDown className="size-3" />
              )}
              <span>
                {positivo ? "+" : ""}
                {variacao}%
              </span>
              <span className="text-muted-foreground">vs mes anterior</span>
            </div>
          </div>
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            {icone}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function KPICards({ kpis }: { kpis: KPIs }) {
  const cards = [
    {
      titulo: "Receita Total",
      valor: kpis.receita_total,
      variacao: kpis.receita_variacao,
      formato: "moeda" as const,
      icone: <DollarSign className="size-6" />,
    },
    {
      titulo: "Usuarios Ativos",
      valor: kpis.usuarios_ativos,
      variacao: kpis.usuarios_variacao,
      formato: "numero" as const,
      icone: <Users className="size-6" />,
    },
    {
      titulo: "Taxa de Conversao",
      valor: kpis.taxa_conversao,
      variacao: kpis.conversao_variacao,
      formato: "percentual" as const,
      icone: <BarChart3 className="size-6" />,
    },
    {
      titulo: "Ticket Medio",
      valor: kpis.ticket_medio,
      variacao: kpis.ticket_variacao,
      formato: "moeda" as const,
      icone: <ShoppingCart className="size-6" />,
    },
    {
      titulo: "Pedidos Hoje",
      valor: kpis.pedidos_hoje,
      variacao: kpis.pedidos_variacao,
      formato: "numero" as const,
      icone: <Zap className="size-6" />,
    },
    {
      titulo: "Tempo de Resposta",
      valor: kpis.tempo_resposta_ms,
      variacao: kpis.tempo_variacao,
      formato: "ms" as const,
      icone: <Clock className="size-6" />,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <KPICard key={card.titulo} {...card} />
      ))}
    </div>
  )
}
