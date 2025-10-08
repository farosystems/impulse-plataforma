"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Reporte } from "@/lib/types"
import { useAppStore } from "@/lib/store"
import { TrendingUp, TrendingDown, CheckCircle2, Clock } from "lucide-react"

interface ReporteViewerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  reporte: Reporte
}

export function ReporteViewer({ open, onOpenChange, reporte }: ReporteViewerProps) {
  const clientes = useAppStore((state) => state.clientes)
  const cliente = clientes.find((c) => c.id === reporte.clienteId)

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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gradient-impulse">Reporte Mensual</DialogTitle>
          <DialogDescription>
            {cliente?.empresa} - {monthNames[reporte.mes - 1]} {reporte.año}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="border-l-4 border-l-[#ff2f12]">
            <CardHeader>
              <CardTitle className="text-base">Resumen del Mes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 rounded-lg bg-green-500/10 p-4">
                  <CheckCircle2 className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="text-2xl font-bold">{reporte.contenido.tareasCompletadas}</p>
                    <p className="text-sm text-muted-foreground">Tareas Completadas</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-yellow-500/10 p-4">
                  <Clock className="h-8 w-8 text-yellow-500" />
                  <div>
                    <p className="text-2xl font-bold">{reporte.contenido.tareasPendientes}</p>
                    <p className="text-sm text-muted-foreground">Tareas Pendientes</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-[#ff0094]">
            <CardHeader>
              <CardTitle className="text-base">Comparación con Mes Anterior</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg bg-muted/50 p-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Mes Anterior</p>
                    <p className="text-xl font-bold">
                      {reporte.contenido.comparacionMesAnterior.tareasCompletadas} tareas
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Mes Actual</p>
                    <p className="text-xl font-bold">{reporte.contenido.tareasCompletadas} tareas</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 rounded-lg border-2 p-4">
                  {reporte.contenido.comparacionMesAnterior.diferencia >= 0 ? (
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  ) : (
                    <TrendingDown className="h-8 w-8 text-red-500" />
                  )}
                  <div className="text-center">
                    <p
                      className={`text-3xl font-bold ${reporte.contenido.comparacionMesAnterior.diferencia >= 0 ? "text-green-500" : "text-red-500"}`}
                    >
                      {reporte.contenido.comparacionMesAnterior.diferencia >= 0 ? "+" : ""}
                      {reporte.contenido.comparacionMesAnterior.diferencia}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {reporte.contenido.comparacionMesAnterior.porcentaje >= 0 ? "+" : ""}
                      {reporte.contenido.comparacionMesAnterior.porcentaje}% de cambio
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Información del Cliente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Empresa:</span>
                <span className="font-medium">{cliente?.empresa}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Representante:</span>
                <span className="font-medium">{cliente?.representante}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Plan:</span>
                <span className="font-medium">{cliente?.planActual}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Rubro:</span>
                <Badge variant="secondary">{cliente?.rubro}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
