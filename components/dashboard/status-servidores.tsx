"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { Servidor } from "@/lib/types"
import { Server } from "lucide-react"

function BarraRecurso({
  label,
  valor,
}: {
  label: string
  valor: number
}) {
  const cor =
    valor > 80
      ? "bg-red-500"
      : valor > 60
        ? "bg-amber-500"
        : "bg-emerald-500"

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-mono text-foreground">{valor}%</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full rounded-full transition-all duration-500 ${cor}`}
          style={{ width: `${valor}%` }}
        />
      </div>
    </div>
  )
}

export function StatusServidores({ dados }: { dados: Servidor[] }) {
  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Status dos Servidores</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-5">
          {dados.map((servidor) => (
            <div
              key={servidor.nome}
              className="rounded-lg border border-border/50 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server className="size-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">
                    {servidor.nome}
                  </span>
                </div>
                <Badge
                  variant={servidor.status === "online" ? "default" : "destructive"}
                  className={
                    servidor.status === "online"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  }
                >
                  {servidor.status === "online" ? "Online" : "Alerta"}
                </Badge>
              </div>
              <div className="flex flex-col gap-3">
                <BarraRecurso label="CPU" valor={servidor.cpu} />
                <BarraRecurso label="Memoria" valor={servidor.memoria} />
                <BarraRecurso label="Disco" valor={servidor.disco} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
