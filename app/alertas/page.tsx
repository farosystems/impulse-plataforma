"use client"

import { useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/store"
import { AlertCircle, CheckCircle2, Bell } from "lucide-react"
import { AlertaItem } from "@/components/alerta-item"
import type { Alerta } from "@/lib/types"

export default function AlertasPage() {
  const clientes = useAppStore((state) => state.clientes)
  const alertas = useAppStore((state) => state.alertas)
  const addAlerta = useAppStore((state) => state.addAlerta)

  // Generar alertas automáticas para pagos próximos
  useEffect(() => {
    const hoy = new Date()

    clientes.forEach((cliente) => {
      const fechaPago = new Date(cliente.fechaPago)
      const diasHastaPago = Math.ceil((fechaPago.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))

      // Verificar si ya existe una alerta de pago para este cliente
      const alertaExistente = alertas.find(
        (a) => a.clienteId === cliente.id && a.tipo === "pago" && !a.leida && diasHastaPago <= 7,
      )

      // Crear alerta si el pago está próximo (7 días o menos) y no existe una alerta
      if (diasHastaPago <= 7 && diasHastaPago >= 0 && !alertaExistente) {
        const nuevaAlerta: Alerta = {
          id: crypto.randomUUID(),
          clienteId: cliente.id,
          tipo: "pago",
          mensaje: `Pago de ${cliente.empresa} vence en ${diasHastaPago} día${diasHastaPago !== 1 ? "s" : ""}`,
          fechaCreacion: new Date(),
          leida: false,
          prioridad: diasHastaPago <= 3 ? "alta" : diasHastaPago <= 5 ? "media" : "baja",
        }
        addAlerta(nuevaAlerta)
      }

      // Crear alerta si el pago está vencido
      if (diasHastaPago < 0 && !alertaExistente) {
        const nuevaAlerta: Alerta = {
          id: crypto.randomUUID(),
          clienteId: cliente.id,
          tipo: "pago",
          mensaje: `Pago de ${cliente.empresa} está vencido (${Math.abs(diasHastaPago)} día${Math.abs(diasHastaPago) !== 1 ? "s" : ""})`,
          fechaCreacion: new Date(),
          leida: false,
          prioridad: "alta",
        }
        addAlerta(nuevaAlerta)
      }
    })
  }, [clientes])

  const alertasNoLeidas = alertas.filter((a) => !a.leida)
  const alertasLeidas = alertas.filter((a) => a.leida)
  const alertasAlta = alertasNoLeidas.filter((a) => a.prioridad === "alta")
  const alertasMedia = alertasNoLeidas.filter((a) => a.prioridad === "media")
  const alertasBaja = alertasNoLeidas.filter((a) => a.prioridad === "baja")

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Alertas</h1>
            <p className="text-muted-foreground">Centro de notificaciones y alertas del sistema</p>
          </div>
          {alertasNoLeidas.length > 0 && (
            <Badge variant="destructive" className="text-lg">
              {alertasNoLeidas.length} sin leer
            </Badge>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-l-4 border-l-red-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Prioridad Alta</CardTitle>
                <AlertCircle className="h-4 w-4 text-red-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertasAlta.length}</div>
              <p className="text-xs text-muted-foreground">Requieren atención inmediata</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Prioridad Media</CardTitle>
                <Bell className="h-4 w-4 text-yellow-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertasMedia.length}</div>
              <p className="text-xs text-muted-foreground">Atención próximamente</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Prioridad Baja</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{alertasBaja.length}</div>
              <p className="text-xs text-muted-foreground">Informativas</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="no_leidas" className="space-y-4">
          <TabsList>
            <TabsTrigger value="no_leidas">
              No Leídas
              {alertasNoLeidas.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {alertasNoLeidas.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="alta">Alta Prioridad</TabsTrigger>
            <TabsTrigger value="media">Media Prioridad</TabsTrigger>
            <TabsTrigger value="baja">Baja Prioridad</TabsTrigger>
            <TabsTrigger value="leidas">Leídas</TabsTrigger>
          </TabsList>

          <TabsContent value="no_leidas" className="space-y-4">
            {alertasNoLeidas.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle2 className="mb-4 h-12 w-12 text-green-500" />
                  <p className="text-lg font-medium">No hay alertas pendientes</p>
                  <p className="text-sm text-muted-foreground">Todas las alertas han sido atendidas</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alertasNoLeidas
                  .sort((a, b) => {
                    const prioridadOrden = { alta: 0, media: 1, baja: 2 }
                    return prioridadOrden[a.prioridad] - prioridadOrden[b.prioridad]
                  })
                  .map((alerta) => (
                    <AlertaItem key={alerta.id} alerta={alerta} />
                  ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="alta" className="space-y-4">
            {alertasAlta.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <AlertCircle className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay alertas de alta prioridad</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alertasAlta.map((alerta) => (
                  <AlertaItem key={alerta.id} alerta={alerta} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="media" className="space-y-4">
            {alertasMedia.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bell className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay alertas de media prioridad</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alertasMedia.map((alerta) => (
                  <AlertaItem key={alerta.id} alerta={alerta} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="baja" className="space-y-4">
            {alertasBaja.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle2 className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay alertas de baja prioridad</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alertasBaja.map((alerta) => (
                  <AlertaItem key={alerta.id} alerta={alerta} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="leidas" className="space-y-4">
            {alertasLeidas.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bell className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay alertas leídas</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alertasLeidas.map((alerta) => (
                  <AlertaItem key={alerta.id} alerta={alerta} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
