"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppStore } from "@/lib/store"
import type { Reporte } from "@/lib/types"

interface GenerarReporteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GenerarReporteDialog({ open, onOpenChange }: GenerarReporteDialogProps) {
  const clientes = useAppStore((state) => state.clientes)
  const tareas = useAppStore((state) => state.tareas)
  const addReporte = useAppStore((state) => state.addReporte)

  const [clienteId, setClienteId] = useState<string>("")
  const [mes, setMes] = useState<number>(new Date().getMonth() + 1)
  const [año, setAño] = useState<number>(new Date().getFullYear())

  const handleGenerar = () => {
    if (!clienteId) return

    const cliente = clientes.find((c) => c.id === clienteId)
    if (!cliente || !cliente.recibeReporte) return

    // Calcular tareas del mes actual
    const tareasDelMes = tareas.filter((t) => t.clienteId === clienteId && t.mes === mes && t.año === año)

    const tareasCompletadas = tareasDelMes.filter((t) => t.estado === "completada").length
    const tareasPendientes = tareasDelMes.filter((t) => t.estado !== "completada").length

    // Calcular tareas del mes anterior
    const mesAnterior = mes === 1 ? 12 : mes - 1
    const añoAnterior = mes === 1 ? año - 1 : año

    const tareasMesAnterior = tareas.filter(
      (t) => t.clienteId === clienteId && t.mes === mesAnterior && t.año === añoAnterior,
    )

    const tareasCompletadasMesAnterior = tareasMesAnterior.filter((t) => t.estado === "completada").length

    const diferencia = tareasCompletadas - tareasCompletadasMesAnterior
    const porcentaje =
      tareasCompletadasMesAnterior > 0 ? Math.round((diferencia / tareasCompletadasMesAnterior) * 100) : 0

    const nuevoReporte: Reporte = {
      id: crypto.randomUUID(),
      clienteId,
      mes,
      año,
      estado: "pendiente_aprobacion",
      fechaGeneracion: new Date(),
      contenido: {
        tareasCompletadas,
        tareasPendientes,
        comparacionMesAnterior: {
          tareasCompletadas: tareasCompletadasMesAnterior,
          diferencia,
          porcentaje,
        },
      },
    }

    addReporte(nuevoReporte)
    onOpenChange(false)
    setClienteId("")
  }

  const clientesConReporte = clientes.filter((c) => c.recibeReporte)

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
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-gradient-impulse">Generar Reporte</DialogTitle>
          <DialogDescription>Selecciona el cliente y el período para generar el reporte</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cliente">Cliente *</Label>
            <Select value={clienteId} onValueChange={setClienteId}>
              <SelectTrigger id="cliente">
                <SelectValue placeholder="Selecciona un cliente" />
              </SelectTrigger>
              <SelectContent>
                {clientesConReporte.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground">
                    No hay clientes configurados para recibir reportes
                  </div>
                ) : (
                  clientesConReporte.map((cliente) => (
                    <SelectItem key={cliente.id} value={cliente.id}>
                      {cliente.empresa}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="mes">Mes *</Label>
              <Select value={mes.toString()} onValueChange={(value) => setMes(Number.parseInt(value))}>
                <SelectTrigger id="mes">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {monthNames.map((month, index) => (
                    <SelectItem key={index} value={(index + 1).toString()}>
                      {month}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="año">Año *</Label>
              <Select value={año.toString()} onValueChange={(value) => setAño(Number.parseInt(value))}>
                <SelectTrigger id="año">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[2024, 2025, 2026].map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleGenerar} disabled={!clienteId} className="bg-gradient-impulse hover:opacity-90">
            Generar Reporte
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
