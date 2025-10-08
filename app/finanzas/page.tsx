"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, TrendingDown, Activity, PieChart } from "lucide-react"
import { useAppStore } from "@/lib/store"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"

export default function FinanzasPage() {
  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth() + 1

  const [selectedYear, setSelectedYear] = useState(currentYear.toString())
  const [selectedMonth, setSelectedMonth] = useState(currentMonth.toString())

  const { cuotas, pagos, gastosEmpresa, tiposGasto, getPagosByCuota } = useAppStore()

  // Filtrar datos por mes y año seleccionados
  const cuotasPeriodo = cuotas.filter(
    (c) => c.mes === parseInt(selectedMonth) && c.año === parseInt(selectedYear)
  )

  const gastosPeriodo = gastosEmpresa.filter((g) => {
    const fecha = new Date(g.fecha)
    return fecha.getMonth() + 1 === parseInt(selectedMonth) && fecha.getFullYear() === parseInt(selectedYear)
  })

  // Calcular ingresos
  const totalFacturado = cuotasPeriodo.reduce((sum, c) => sum + c.monto, 0)
  const totalCobrado = cuotasPeriodo
    .map((c) => getPagosByCuota(c.id).reduce((sum, p) => sum + p.monto, 0))
    .reduce((sum, val) => sum + val, 0)

  // Calcular egresos
  const totalGastos = gastosPeriodo.reduce((sum, g) => sum + g.monto, 0)

  // Calcular balance
  const balance = totalCobrado - totalGastos
  const margen = totalCobrado > 0 ? ((balance / totalCobrado) * 100).toFixed(1) : "0.0"

  // Gastos por tipo
  const gastosPorTipo = tiposGasto
    .map((tipo) => {
      const gastosDelTipo = gastosPeriodo.filter((g) => g.tipoGastoId === tipo.id)
      const total = gastosDelTipo.reduce((sum, g) => sum + g.monto, 0)
      const porcentaje = totalGastos > 0 ? (total / totalGastos) * 100 : 0
      return {
        nombre: tipo.nombre,
        total,
        porcentaje,
        cantidad: gastosDelTipo.length,
      }
    })
    .filter((g) => g.total > 0)
    .sort((a, b) => b.total - a.total)

  // Datos para tabla comparativa mensual
  const mesesDelAño = Array.from({ length: 12 }, (_, i) => i + 1)
  const datosComparativos = mesesDelAño.map((mes) => {
    const cuotasMes = cuotas.filter((c) => c.mes === mes && c.año === parseInt(selectedYear))
    const gastosMes = gastosEmpresa.filter((g) => {
      const fecha = new Date(g.fecha)
      return fecha.getMonth() + 1 === mes && fecha.getFullYear() === parseInt(selectedYear)
    })

    const facturadoMes = cuotasMes.reduce((sum, c) => sum + c.monto, 0)
    const cobradoMes = cuotasMes
      .map((c) => getPagosByCuota(c.id).reduce((sum, p) => sum + p.monto, 0))
      .reduce((sum, val) => sum + val, 0)
    const gastosMesTotal = gastosMes.reduce((sum, g) => sum + g.monto, 0)

    return {
      mes,
      facturado: facturadoMes,
      cobrado: cobradoMes,
      gastos: gastosMesTotal,
      balance: cobradoMes - gastosMesTotal,
    }
  })

  const mesesNombres = [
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

  // Estadísticas del año
  const totalFacturadoAño = datosComparativos.reduce((sum, d) => sum + d.facturado, 0)
  const totalCobradoAño = datosComparativos.reduce((sum, d) => sum + d.cobrado, 0)
  const totalGastosAño = datosComparativos.reduce((sum, d) => sum + d.gastos, 0)
  const balanceAño = totalCobradoAño - totalGastosAño

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Análisis Financiero</h1>
            <p className="text-muted-foreground">Dashboard de ingresos, egresos y balance</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mesesNombres.map((mes, index) => (
                  <SelectItem key={index + 1} value={(index + 1).toString()}>
                    {mes}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 5 }, (_, i) => currentYear - 2 + i).map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Métricas del período seleccionado */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Facturado</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalFacturado.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{cuotasPeriodo.length} cuotas generadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cobrado</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${totalCobrado.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {((totalCobrado / totalFacturado) * 100 || 0).toFixed(1)}% del facturado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gastos</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${totalGastos.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{gastosPeriodo.length} gastos registrados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Balance</CardTitle>
              <Activity className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${balance >= 0 ? "text-green-600" : "text-red-600"}`}>
                ${balance.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Margen: {margen}%</p>
            </CardContent>
          </Card>
        </div>

        {/* Gastos por tipo */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Distribución de Gastos por Tipo
            </CardTitle>
          </CardHeader>
          <CardContent>
            {gastosPorTipo.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No hay gastos registrados en este período
              </div>
            ) : (
              <div className="space-y-4">
                {gastosPorTipo.map((gasto) => (
                  <div key={gasto.nombre} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{gasto.nombre}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-muted-foreground">{gasto.cantidad} gastos</span>
                        <span className="font-bold">${gasto.total.toLocaleString()}</span>
                        <span className="text-muted-foreground w-12 text-right">
                          {gasto.porcentaje.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                    <Progress value={gasto.porcentaje} className="h-2" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Resumen anual */}
        <div className="grid gap-6 md:grid-cols-4">
          <Card className="md:col-span-4">
            <CardHeader>
              <CardTitle>Resumen Anual {selectedYear}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4 mb-6">
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Total Facturado</div>
                  <div className="text-2xl font-bold">${totalFacturadoAño.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Total Cobrado</div>
                  <div className="text-2xl font-bold text-green-600">${totalCobradoAño.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Total Gastos</div>
                  <div className="text-2xl font-bold text-red-600">${totalGastosAño.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Balance Anual</div>
                  <div
                    className={`text-2xl font-bold ${balanceAño >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    ${balanceAño.toLocaleString()}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabla comparativa mensual */}
        <Card>
          <CardHeader>
            <CardTitle>Comparativa Mensual {selectedYear}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mes</TableHead>
                  <TableHead className="text-right">Facturado</TableHead>
                  <TableHead className="text-right">Cobrado</TableHead>
                  <TableHead className="text-right">Gastos</TableHead>
                  <TableHead className="text-right">Balance</TableHead>
                  <TableHead className="text-right">%</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {datosComparativos.map((dato) => {
                  const margenMes = dato.cobrado > 0 ? ((dato.balance / dato.cobrado) * 100).toFixed(1) : "0.0"
                  const esActual = dato.mes === parseInt(selectedMonth)

                  return (
                    <TableRow key={dato.mes} className={esActual ? "bg-gradient-impulse-soft" : ""}>
                      <TableCell className="font-medium">
                        {mesesNombres[dato.mes - 1]}
                        {esActual && <span className="ml-2 text-xs text-primary">(Actual)</span>}
                      </TableCell>
                      <TableCell className="text-right">${dato.facturado.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-green-600 font-medium">
                        ${dato.cobrado.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right text-red-600 font-medium">
                        ${dato.gastos.toLocaleString()}
                      </TableCell>
                      <TableCell
                        className={`text-right font-bold ${dato.balance >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        ${dato.balance.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">{margenMes}%</TableCell>
                    </TableRow>
                  )
                })}
                <TableRow className="bg-muted/50 font-bold">
                  <TableCell>TOTAL</TableCell>
                  <TableCell className="text-right">${totalFacturadoAño.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-green-600">${totalCobradoAño.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-red-600">${totalGastosAño.toLocaleString()}</TableCell>
                  <TableCell
                    className={`text-right ${balanceAño >= 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    ${balanceAño.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {totalCobradoAño > 0 ? ((balanceAño / totalCobradoAño) * 100).toFixed(1) : "0.0"}%
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
