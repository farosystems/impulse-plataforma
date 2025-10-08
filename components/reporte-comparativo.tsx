"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export function ReporteComparativo() {
  const tareas = useAppStore((state) => state.tareas)

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  const mesAnterior = currentMonth === 1 ? 12 : currentMonth - 1
  const añoAnterior = currentMonth === 1 ? currentYear - 1 : currentYear

  const tareasActuales = tareas.filter((t) => t.mes === currentMonth && t.año === currentYear)
  const tareasAnteriores = tareas.filter((t) => t.mes === mesAnterior && t.año === añoAnterior)

  const data = [
    {
      mes: "Mes Anterior",
      completadas: tareasAnteriores.filter((t) => t.estado === "completada").length,
      pendientes: tareasAnteriores.filter((t) => t.estado !== "completada").length,
    },
    {
      mes: "Mes Actual",
      completadas: tareasActuales.filter((t) => t.estado === "completada").length,
      pendientes: tareasActuales.filter((t) => t.estado !== "completada").length,
    },
  ]

  const chartConfig = {
    completadas: {
      label: "Completadas",
      color: "#22c55e",
    },
    pendientes: {
      label: "Pendientes",
      color: "#eab308",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comparación Mensual</CardTitle>
        <CardDescription>Tareas completadas vs pendientes - Mes actual vs anterior</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="completadas" fill="var(--color-completadas)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pendientes" fill="var(--color-pendientes)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
