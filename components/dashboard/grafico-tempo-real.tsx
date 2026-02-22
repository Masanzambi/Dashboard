"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import type { MetricaTempoReal } from "@/lib/types"

const chartConfig = {
  requisicoes: {
    label: "Requisicoes",
    color: "var(--chart-1)",
  },
  latencia: {
    label: "Latencia (ms)",
    color: "var(--chart-3)",
  },
  erros: {
    label: "Erros",
    color: "var(--chart-5)",
  },
}

export function GraficoTempoReal({ dados }: { dados: MetricaTempoReal[] }) {
  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-foreground">
            Monitoramento em Tempo Real
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs text-emerald-400">Ao Vivo</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <LineChart data={dados} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="hora"
              stroke="var(--muted-foreground)"
              fontSize={11}
              interval={2}
            />
            <YAxis
              yAxisId="left"
              stroke="var(--muted-foreground)"
              fontSize={11}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="var(--muted-foreground)"
              fontSize={11}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="requisicoes"
              stroke="var(--chart-1)"
              strokeWidth={2}
              dot={false}
              animationDuration={1500}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="latencia"
              stroke="var(--chart-3)"
              strokeWidth={2}
              dot={false}
              strokeDasharray="4 4"
              animationDuration={1500}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
