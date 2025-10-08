"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, Bell, Info, Check, Trash2, DollarSign, CheckSquare, Calendar } from "lucide-react"
import type { Alerta } from "@/lib/types"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

interface AlertaItemProps {
  alerta: Alerta
}

export function AlertaItem({ alerta }: AlertaItemProps) {
  const markAlertaAsRead = useAppStore((state) => state.markAlertaAsRead)
  const deleteAlerta = useAppStore((state) => state.deleteAlerta)
  const clientes = useAppStore((state) => state.clientes)

  const cliente = clientes.find((c) => c.id === alerta.clienteId)

  const handleMarkAsRead = () => {
    markAlertaAsRead(alerta.id)
  }

  const handleDelete = () => {
    deleteAlerta(alerta.id)
  }

  const getPrioridadIcon = () => {
    switch (alerta.prioridad) {
      case "alta":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case "media":
        return <Bell className="h-5 w-5 text-yellow-500" />
      case "baja":
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const getTipoIcon = () => {
    switch (alerta.tipo) {
      case "pago":
        return <DollarSign className="h-4 w-4" />
      case "tarea":
        return <CheckSquare className="h-4 w-4" />
      case "general":
        return <Calendar className="h-4 w-4" />
    }
  }

  const getPrioridadBadge = () => {
    switch (alerta.prioridad) {
      case "alta":
        return (
          <Badge variant="outline" className="border-red-500 text-red-500">
            Alta
          </Badge>
        )
      case "media":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            Media
          </Badge>
        )
      case "baja":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Baja
          </Badge>
        )
    }
  }

  const getTipoBadge = () => {
    const tipoLabels = {
      pago: "Pago",
      tarea: "Tarea",
      general: "General",
    }
    return <Badge variant="secondary">{tipoLabels[alerta.tipo]}</Badge>
  }

  return (
    <Card
      className={cn(
        "transition-all hover:shadow-md",
        !alerta.leida && "border-l-4",
        alerta.prioridad === "alta" && !alerta.leida && "border-l-red-500",
        alerta.prioridad === "media" && !alerta.leida && "border-l-yellow-500",
        alerta.prioridad === "baja" && !alerta.leida && "border-l-blue-500",
        alerta.leida && "bg-muted/30 opacity-60",
      )}
    >
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex-shrink-0">{getPrioridadIcon()}</div>

        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            {getTipoIcon()}
            <h3 className={cn("font-medium", alerta.leida && "text-muted-foreground")}>{alerta.mensaje}</h3>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">{cliente?.empresa || "Cliente desconocido"}</p>
            <span className="text-xs text-muted-foreground">•</span>
            <p className="text-xs text-muted-foreground">
              {new Date(alerta.fechaCreacion).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {getPrioridadBadge()}
          {getTipoBadge()}

          <div className="flex gap-1">
            {!alerta.leida && (
              <Button variant="ghost" size="sm" onClick={handleMarkAsRead} title="Marcar como leída">
                <Check className="h-4 w-4" />
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={handleDelete} title="Eliminar">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
