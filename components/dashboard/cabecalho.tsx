"use client"

import { Badge } from "@/components/ui/badge"
import { Activity, RefreshCw } from "lucide-react"

interface CabecalhoProps {
  atualizadoEm: string
  atualizando: boolean
  onAtualizar: () => void
}

export function Cabecalho({ atualizadoEm, atualizando, onAtualizar }: CabecalhoProps) {
  const formatarHora = (iso: string) => {
    try {
      return new Date(iso).toLocaleString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    } catch {
      return "--:--:--"
    }
  }

  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
          <Activity className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground lg:text-2xl text-balance">
            Painel de Controle
          </h1>
          <p className="text-sm text-muted-foreground">
            Metricas e indicadores em tempo real
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="outline" className="text-muted-foreground border-border/50">
          Atualizado: {formatarHora(atualizadoEm)}
        </Badge>
        <button
          onClick={onAtualizar}
          disabled={atualizando}
          className="flex items-center gap-2 rounded-lg border border-border/50 bg-secondary/50 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50"
          aria-label="Atualizar dados"
        >
          <RefreshCw className={`size-4 ${atualizando ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">Atualizar</span>
        </button>
      </div>
    </header>
  )
}
