"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAppStore } from "@/lib/store"
import { FileText, TrendingUp, Calendar } from "lucide-react"
import { ReporteCard } from "@/components/reporte-card"
import { GenerarReporteDialog } from "@/components/generar-reporte-dialog"
import { ReporteComparativo } from "@/components/reporte-comparativo"

export default function ReportesPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const reportes = useAppStore((state) => state.reportes)
  const clientes = useAppStore((state) => state.clientes)

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  const reportesPendientes = reportes.filter((r) => r.estado === "pendiente_aprobacion")
  const reportesAprobados = reportes.filter((r) => r.estado === "aprobado")
  const reportesEnviados = reportes.filter((r) => r.estado === "enviado")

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
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
            <p className="text-muted-foreground">Genera y gestiona reportes mensuales para clientes</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
            <FileText className="mr-2 h-4 w-4" />
            Generar Reporte
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Pendientes Aprobación</CardTitle>
                <FileText className="h-4 w-4 text-yellow-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportesPendientes.length}</div>
              <p className="text-xs text-muted-foreground">Requieren revisión</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Aprobados</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportesAprobados.length}</div>
              <p className="text-xs text-muted-foreground">Listos para enviar</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Enviados</CardTitle>
                <Calendar className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportesEnviados.length}</div>
              <p className="text-xs text-muted-foreground">Este mes</p>
            </CardContent>
          </Card>
        </div>

        <ReporteComparativo />

        <Tabs defaultValue="pendientes" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pendientes">Pendientes Aprobación</TabsTrigger>
            <TabsTrigger value="aprobados">Aprobados</TabsTrigger>
            <TabsTrigger value="enviados">Enviados</TabsTrigger>
            <TabsTrigger value="todos">Todos</TabsTrigger>
          </TabsList>

          <TabsContent value="pendientes" className="space-y-4">
            {reportesPendientes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay reportes pendientes de aprobación</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {reportesPendientes.map((reporte) => (
                  <ReporteCard key={reporte.id} reporte={reporte} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="aprobados" className="space-y-4">
            {reportesAprobados.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <TrendingUp className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay reportes aprobados</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {reportesAprobados.map((reporte) => (
                  <ReporteCard key={reporte.id} reporte={reporte} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="enviados" className="space-y-4">
            {reportesEnviados.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay reportes enviados</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {reportesEnviados.map((reporte) => (
                  <ReporteCard key={reporte.id} reporte={reporte} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="todos" className="space-y-4">
            {reportes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay reportes generados</p>
                  <Button onClick={() => setDialogOpen(true)} variant="outline" className="mt-4">
                    <FileText className="mr-2 h-4 w-4" />
                    Generar primer reporte
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {reportes.map((reporte) => (
                  <ReporteCard key={reporte.id} reporte={reporte} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        <GenerarReporteDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      </div>
    </DashboardLayout>
  )
}
