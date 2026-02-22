"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts"
import type { VendaMensal } from "@/lib/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const chartConfig = {
  vendas: {
    label: "Vendas",
    color: "var(--chart-1)",
  },
  meta: {
    label: "Meta",
    color: "var(--chart-2)",
  },
  lucro: {
    label: "Lucro",
    color: "var(--chart-3)",
  },
}

export function GraficoVendas({ dados }: { dados: VendaMensal[] }) {
  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm col-span-2">
      <CardHeader>
        <CardTitle className="text-foreground">Vendas Mensais</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="area">
          <TabsList>
            <TabsTrigger value="area">Area</TabsTrigger>
            <TabsTrigger value="barras">Barras</TabsTrigger>
          </TabsList>
          <TabsContent value="area">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <AreaChart data={dados} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradVendas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradMeta" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                />
                <Area
                  type="monotone"
                  dataKey="vendas"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  fill="url(#gradVendas)"
                  animationDuration={1500}
                />
                <Area
                  type="monotone"
                  dataKey="meta"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="url(#gradMeta)"
                  animationDuration={1500}
                />
              </AreaChart>
            </ChartContainer>
          </TabsContent>
          <TabsContent value="barras">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={dados} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="vendas" fill="var(--chart-1)" radius={[4, 4, 0, 0]} animationDuration={1200} />
                <Bar dataKey="lucro" fill="var(--chart-3)" radius={[4, 4, 0, 0]} animationDuration={1200} />
              </BarChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
