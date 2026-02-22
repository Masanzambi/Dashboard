"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"
import type { Produto } from "@/lib/types"

const chartConfig = {
  Eletronicos: { label: "Eletronicos", color: "hsl(220, 70%, 55%)" },
  Vestuario: { label: "Vestuario", color: "hsl(165, 60%, 50%)" },
  Alimentos: { label: "Alimentos", color: "hsl(45, 80%, 55%)" },
  Servicos: { label: "Servicos", color: "hsl(280, 60%, 55%)" },
  Outros: { label: "Outros", color: "hsl(15, 70%, 55%)" },
}

export function GraficoProdutos({ dados }: { dados: Produto[] }) {
  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Vendas por Categoria</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[300px] w-full">
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value, name) => (
                    <span className="text-foreground">
                      {name}: {value}%
                    </span>
                  )}
                />
              }
            />
            <Pie
              data={dados}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={3}
              dataKey="valor"
              nameKey="nome"
              animationDuration={1200}
              strokeWidth={0}
            >
              {dados.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.cor} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          {dados.map((produto) => (
            <div key={produto.nome} className="flex items-center gap-2">
              <div
                className="size-3 rounded-sm"
                style={{ backgroundColor: produto.cor }}
              />
              <span className="text-sm text-muted-foreground">
                {produto.nome} ({produto.valor}%)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
