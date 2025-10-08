"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FileText, MoreVertical, Check, Send, Eye, Download } from "lucide-react"
import type { Reporte } from "@/lib/types"
import { useAppStore } from "@/lib/store"
import { useState } from "react"
import { ReporteViewer } from "./reporte-viewer"

interface ReporteCardProps {
  reporte: Reporte
}

export function ReporteCard({ reporte }: ReporteCardProps) {
  const updateReporte = useAppStore((state) => state.updateReporte)
  const clientes = useAppStore((state) => state.clientes)
  const [viewerOpen, setViewerOpen] = useState(false)

  const cliente = clientes.find((c) => c.id === reporte.clienteId)

  const handleAprobar = () => {
    updateReporte(reporte.id, {
      estado: "aprobado",
      fechaAprobacion: new Date(),
    })
  }

  const handleEnviar = () => {
    updateReporte(reporte.id, {
      estado: "enviado",
      fechaEnvio: new Date(),
    })
  }

  const getEstadoBadge = () => {
    switch (reporte.estado) {
      case "borrador":
        return <Badge variant="secondary">Borrador</Badge>
      case "pendiente_aprobacion":
        return (
          <Badge variant="outline" className="border-yellow-500 text-yellow-500">
            Pendiente Aprobación
          </Badge>
        )
      case "aprobado":
        return (
          <Badge variant="outline" className="border-green-500 text-green-500">
            Aprobado
          </Badge>
        )
      case "enviado":
        return (
          <Badge variant="outline" className="border-blue-500 text-blue-500">
            Enviado
          </Badge>
        )
    }
  }

  const monthNames = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ]

  return (
    <>
      <Card className="relative overflow-hidden transition-all hover:shadow-lg">
        <div className="absolute right-0 top-0 h-full w-1 bg-gradient-impulse" />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{cliente?.empresa || "Cliente desconocido"}</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                {monthNames[reporte.mes - 1]} {reporte.año}
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setViewerOpen(true)}>
                  <Eye className="mr-2 h-4 w-4" />
                  Ver Reporte
                </DropdownMenuItem>
                {reporte.estado === "pendiente_aprobacion" && (
                  <DropdownMenuItem onClick={handleAprobar}>
                    <Check className="mr-2 h-4 w-4" />
                    Aprobar
                  </DropdownMenuItem>
                )}
                {reporte.estado === "aprobado" && (
                  <DropdownMenuItem onClick={handleEnviar}>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar por Email
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar PDF
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            {getEstadoBadge()}
            <FileText className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-3">
            <div>
              <p className="text-xs text-muted-foreground">Completadas</p>
              <p className="text-lg font-bold">{reporte.contenido.tareasCompletadas}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Pendientes</p>
              <p className="text-lg font-bold">{reporte.contenido.tareasPendientes}</p>
            </div>
          </div>

          <div className="rounded-lg border p-3">
            <p className="text-xs text-muted-foreground">Comparación mes anterior</p>
            <div className="mt-1 flex items-center gap-2">
              <span
                className={`text-lg font-bold ${reporte.contenido.comparacionMesAnterior.diferencia >= 0 ? "text-green-500" : "text-red-500"}`}
              >
                {reporte.contenido.comparacionMesAnterior.diferencia >= 0 ? "+" : ""}
                {reporte.contenido.comparacionMesAnterior.diferencia}
              </span>
              <span className="text-sm text-muted-foreground">
                ({reporte.contenido.comparacionMesAnterior.porcentaje >= 0 ? "+" : ""}
                {reporte.contenido.comparacionMesAnterior.porcentaje}%)
              </span>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            {reporte.estado === "pendiente_aprobacion" && (
              <Button onClick={handleAprobar} size="sm" className="flex-1 bg-gradient-impulse hover:opacity-90">
                <Check className="mr-2 h-4 w-4" />
                Aprobar
              </Button>
            )}
            {reporte.estado === "aprobado" && (
              <Button onClick={handleEnviar} size="sm" className="flex-1 bg-gradient-impulse hover:opacity-90">
                <Send className="mr-2 h-4 w-4" />
                Enviar
              </Button>
            )}
          </div>

          <div className="space-y-1 border-t pt-3 text-xs text-muted-foreground">
            <p>Generado: {new Date(reporte.fechaGeneracion).toLocaleDateString("es-ES")}</p>
            {reporte.fechaAprobacion && (
              <p>Aprobado: {new Date(reporte.fechaAprobacion).toLocaleDateString("es-ES")}</p>
            )}
            {reporte.fechaEnvio && <p>Enviado: {new Date(reporte.fechaEnvio).toLocaleDateString("es-ES")}</p>}
          </div>
        </CardContent>
      </Card>

      <ReporteViewer open={viewerOpen} onOpenChange={setViewerOpen} reporte={reporte} />
    </>
  )
}
