"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { CheckCircle2, Circle, Clock, MoreVertical, Play, Check, Trash2 } from "lucide-react"
import type { Tarea } from "@/lib/types"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

interface TareaItemProps {
  tarea: Tarea
  clienteNombre: string
}

export function TareaItem({ tarea, clienteNombre }: TareaItemProps) {
  const updateTarea = useAppStore((state) => state.updateTarea)
  const deleteTarea = useAppStore((state) => state.deleteTarea)

  const handleEstadoChange = (nuevoEstado: Tarea["estado"]) => {
    updateTarea(tarea.id, {
      estado: nuevoEstado,
      fechaCompletada: nuevoEstado === "completada" ? new Date() : undefined,
    })
  }

  const handleDelete = () => {
    deleteTarea(tarea.id)
  }

  const getEstadoIcon = () => {
    switch (tarea.estado) {
      case "pendiente":
        return <Circle className="h-5 w-5 text-yellow-500" />
      case "en_progreso":
        return <Clock className="h-5 w-5 text-blue-500" />
      case "completada":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
    }
  }

  const getEstadoBadge = () => {
    switch (tarea.estado) {
      case "pendiente":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            Pendiente
          </Badge>
        )
      case "en_progreso":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            En Progreso
          </Badge>
        )
      case "completada":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            Completada
          </Badge>
        )
    }
  }

  return (
    <Card className={cn("transition-all hover:shadow-md", tarea.estado === "completada" && "bg-muted/50 opacity-75")}>
      <CardContent className="flex items-center gap-4 p-4">
        <div className="flex-shrink-0">{getEstadoIcon()}</div>

        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-2">
            <h3 className={cn("font-medium", tarea.estado === "completada" && "line-through text-muted-foreground")}>
              {tarea.titulo}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {tarea.tipo === "mensual" ? "Mensual" : "Única vez"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{clienteNombre}</p>
          {tarea.descripcion && <p className="text-sm text-muted-foreground">{tarea.descripcion}</p>}
          {tarea.fechaCompletada && (
            <p className="text-xs text-muted-foreground">
              Completada el {new Date(tarea.fechaCompletada).toLocaleDateString("es-ES")}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {getEstadoBadge()}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {tarea.estado === "pendiente" && (
                <DropdownMenuItem onClick={() => handleEstadoChange("en_progreso")}>
                  <Play className="mr-2 h-4 w-4" />
                  Iniciar
                </DropdownMenuItem>
              )}
              {tarea.estado === "en_progreso" && (
                <DropdownMenuItem onClick={() => handleEstadoChange("completada")}>
                  <Check className="mr-2 h-4 w-4" />
                  Completar
                </DropdownMenuItem>
              )}
              {tarea.estado === "completada" && (
                <DropdownMenuItem onClick={() => handleEstadoChange("pendiente")}>
                  <Circle className="mr-2 h-4 w-4" />
                  Marcar como pendiente
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleDelete} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  )
}
