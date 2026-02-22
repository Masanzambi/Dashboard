"use client"

import useSWR from "swr"
import type { DashboardData } from "@/lib/types"
import { Cabecalho } from "@/components/dashboard/cabecalho"
import { KPICards } from "@/components/dashboard/kpi-cards"
import { GraficoVendas } from "@/components/dashboard/grafico-vendas"
import { GraficoProdutos } from "@/components/dashboard/grafico-produtos"
import { GraficoTempoReal } from "@/components/dashboard/grafico-tempo-real"
import { GraficoTrafego } from "@/components/dashboard/grafico-trafego"
import { ListaAtividades } from "@/components/dashboard/lista-atividades"
import { StatusServidores } from "@/components/dashboard/status-servidores"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-8 w-40" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="border-border/50 bg-card/80">
            <CardContent className="pt-0">
              <Skeleton className="mb-2 h-4 w-20" />
              <Skeleton className="mb-2 h-8 w-32" />
              <Skeleton className="h-3 w-24" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Skeleton className="col-span-2 h-[400px] rounded-xl" />
        <Skeleton className="h-[400px] rounded-xl" />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Skeleton className="col-span-2 h-[360px] rounded-xl" />
        <Skeleton className="h-[360px] rounded-xl" />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const { data, isLoading, isValidating, mutate } = useSWR<DashboardData>(
    "/api/dashboard",
    fetcher,
    {
      refreshInterval: 30000,
      revalidateOnFocus: true,
    }
  )

  if (isLoading || !data) {
    return (
      <main className="min-h-screen bg-background">
        <DashboardSkeleton />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="flex flex-col gap-6 p-4 lg:p-6">
        <Cabecalho
          atualizadoEm={data.atualizado_em}
          atualizando={isValidating}
          onAtualizar={() => mutate()}
        />

        <KPICards kpis={data.kpis} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <GraficoVendas dados={data.vendas_mensal} />
          <GraficoProdutos dados={data.produtos} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <GraficoTempoReal dados={data.tempo_real} />
          <GraficoTrafego dados={data.trafego_semanal} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ListaAtividades dados={data.atividades} />
          <StatusServidores dados={data.servidores} />
        </div>

        <footer className="pb-4 text-center text-xs text-muted-foreground">
          Dados gerados por script Python | Atualiza automaticamente a cada 30s
        </footer>
      </div>
    </main>
  )
}
