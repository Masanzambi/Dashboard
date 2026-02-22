"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Atividade } from "@/lib/types"
import { ShoppingCart, UserPlus, AlertTriangle, Server } from "lucide-react"

const iconeAtividade = {
  venda: <ShoppingCart className="size-4" />,
  usuario: <UserPlus className="size-4" />,
  alerta: <AlertTriangle className="size-4" />,
  sistema: <Server className="size-4" />,
}

const corAtividade = {
  venda: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  usuario: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  alerta: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  sistema: "bg-slate-500/10 text-slate-400 border-slate-500/20",
}

const labelAtividade = {
  venda: "Venda",
  usuario: "Usuario",
  alerta: "Alerta",
  sistema: "Sistema",
}

export function ListaAtividades({ dados }: { dados: Atividade[] }) {
  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-foreground">Atividade Recente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {dados.map((atividade, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/50"
            >
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${corAtividade[atividade.tipo]}`}
              >
                {iconeAtividade[atividade.tipo]}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="truncate text-sm text-foreground">
                  {atividade.descricao}
                </p>
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`text-xs ${corAtividade[atividade.tipo]}`}
                  >
                    {labelAtividade[atividade.tipo]}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {atividade.tempo}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
