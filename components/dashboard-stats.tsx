"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CheckSquare, AlertCircle, TrendingUp } from "lucide-react"
import { useAppStore } from "@/lib/store"
import Link from "next/link"

export function DashboardStats() {
  const clientes = useAppStore((state) => state.clientes)
  const tareas = useAppStore((state) => state.tareas)
  const alertas = useAppStore((state) => state.alertas)
  const reportes = useAppStore((state) => state.reportes)

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  const tareasDelMes = tareas.filter((t) => t.mes === currentMonth && t.año === currentYear)
  const tareasPendientes = tareasDelMes.filter((t) => t.estado === "pendiente" || t.estado === "en_progreso")
  const alertasActivas = alertas.filter((a) => !a.leida)
  const reportesDelMes = reportes.filter((r) => r.mes === currentMonth && r.año === currentYear)

  const stats = [
    {
      title: "Total Clientes",
      value: clientes.length.toString(),
      description: "Clientes activos",
      icon: Users,
      trend: "+0%",
      href: "/clientes",
    },
    {
      title: "Tareas Pendientes",
      value: tareasPendientes.length.toString(),
      description: "Este mes",
      icon: CheckSquare,
      trend: tareasPendientes.length.toString(),
      href: "/tareas",
    },
    {
      title: "Alertas Activas",
      value: alertasActivas.length.toString(),
      description: "Requieren atención",
      icon: AlertCircle,
      trend: alertasActivas.length.toString(),
      href: "/alertas",
    },
    {
      title: "Reportes Generados",
      value: reportesDelMes.length.toString(),
      description: "Este mes",
      icon: TrendingUp,
      trend: "+0%",
      href: "/reportes",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Link key={stat.title} href={stat.href}>
          <Card className="relative overflow-hidden transition-all hover:shadow-lg cursor-pointer">
            <div className="absolute right-0 top-0 h-full w-1 bg-gradient-impulse" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <div className="mt-2 flex items-center gap-1 text-xs">
                <span className="text-gradient-impulse font-medium">{stat.trend}</span>
                <span className="text-muted-foreground">vs mes anterior</span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
