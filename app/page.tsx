"use client"

import { useEffect } from "react"
import { useAppStore } from "@/lib/store"
import { seedPlanes, seedConceptos, seedModulos, seedTiposGasto, seedUsuarioAdmin } from "@/lib/seed-data"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card } from "@/components/ui/card"
import { TrendingUp, Users, FileText, DollarSign, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const clientes = useAppStore((state) => state.clientes)
  const tareas = useAppStore((state) => state.tareas)
  const cuotas = useAppStore((state) => state.cuotas)
  const alertas = useAppStore((state) => state.alertas)
  const planes = useAppStore((state) => state.planes)
  const addPlan = useAppStore((state) => state.addPlan)
  const conceptos = useAppStore((state) => state.conceptos)
  const addConcepto = useAppStore((state) => state.addConcepto)
  const modulos = useAppStore((state) => state.modulos)
  const addModulo = useAppStore((state) => state.addModulo)
  const tiposGasto = useAppStore((state) => state.tiposGasto)
  const addTipoGasto = useAppStore((state) => state.addTipoGasto)
  const currentUser = useAppStore((state) => state.currentUser)
  const setCurrentUser = useAppStore((state) => state.setCurrentUser)

  useEffect(() => {
    if (planes.length === 0) {
      seedPlanes.forEach((plan) => addPlan(plan))
    }
    if (conceptos.length === 0) {
      seedConceptos.forEach((concepto) => addConcepto(concepto))
    }
    if (modulos.length === 0) {
      seedModulos.forEach((modulo) => addModulo(modulo))
    }
    if (tiposGasto.length === 0) {
      seedTiposGasto.forEach((tipo) => addTipoGasto(tipo))
    }
    if (!currentUser) {
      setCurrentUser(seedUsuarioAdmin)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const tareasPendientes = tareas.filter((t) => t.estado === "pendiente").length
  const cuotasPendientes = cuotas.filter((c) => c.estado === "pendiente").length
  const alertasNoLeidas = alertas.filter((a) => !a.leida).length
  const ingresosDelMes = cuotas
    .filter((c) => c.estado === "pagada" && new Date(c.fechaEmision).getMonth() === new Date().getMonth())
    .reduce((sum, c) => sum + c.monto, 0)

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-impulse p-8 text-white">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold tracking-tight">Bienvenido a IMPULSE</h1>
            <p className="mt-2 text-lg text-white/90">Sistema de gestión interno para agencia de marketing</p>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 bg-white/10 blur-3xl" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/clientes">
            <Card className="group cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/20">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Clientes Activos</p>
                    <p className="mt-2 text-3xl font-bold">{clientes.filter((c) => c.activo).length}</p>
                  </div>
                  <div className="rounded-xl bg-gradient-impulse-soft p-3">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                  <span className="text-green-500">+12%</span>
                  <span className="ml-2 text-muted-foreground">vs mes anterior</span>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/tareas">
            <Card className="group cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/20">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Tareas Pendientes</p>
                    <p className="mt-2 text-3xl font-bold">{tareasPendientes}</p>
                  </div>
                  <div className="rounded-xl bg-gradient-impulse-soft p-3">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <span className="text-muted-foreground">{tareas.length} tareas totales</span>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/facturacion">
            <Card className="group cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/20">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Cuotas Pendientes</p>
                    <p className="mt-2 text-3xl font-bold">{cuotasPendientes}</p>
                  </div>
                  <div className="rounded-xl bg-gradient-impulse-soft p-3">
                    <DollarSign className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4 flex items-center text-sm">
                  <span className="text-muted-foreground">${ingresosDelMes.toLocaleString()} cobrado este mes</span>
                </div>
              </div>
            </Card>
          </Link>

          <Card className="group cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/20">
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Alertas Activas</p>
                  <p className="mt-2 text-3xl font-bold">{alertasNoLeidas}</p>
                </div>
                <div className="rounded-xl bg-gradient-impulse-soft p-3">
                  <AlertCircle className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-muted-foreground">{alertas.length} alertas totales</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold">Actividad Reciente</h3>
              <p className="text-sm text-muted-foreground">Últimas acciones en el sistema</p>
              <div className="mt-6 flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-muted p-4">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">No hay actividad reciente</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold">Próximos Vencimientos</h3>
              <p className="text-sm text-muted-foreground">Pagos y tareas por vencer</p>
              <div className="mt-6 flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-muted p-4">
                  <AlertCircle className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">No hay vencimientos próximos</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
