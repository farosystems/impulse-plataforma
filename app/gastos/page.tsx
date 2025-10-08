"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, TrendingDown, Tag, Calendar, Trash2, Edit } from "lucide-react"
import { useAppStore } from "@/lib/store"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function GastosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [gastoDialogOpen, setGastoDialogOpen] = useState(false)
  const [tipoGastoDialogOpen, setTipoGastoDialogOpen] = useState(false)

  // Estados para nuevo gasto
  const [tipoGastoId, setTipoGastoId] = useState("")
  const [conceptoGasto, setConceptoGasto] = useState("")
  const [montoGasto, setMontoGasto] = useState("")
  const [fechaGasto, setFechaGasto] = useState(new Date().toISOString().split("T")[0])
  const [comprobanteGasto, setComprobanteGasto] = useState("")

  // Estados para nuevo tipo de gasto
  const [nombreTipoGasto, setNombreTipoGasto] = useState("")
  const [descripcionTipoGasto, setDescripcionTipoGasto] = useState("")

  const { tiposGasto, gastosEmpresa, addTipoGasto, addGastoEmpresa, updateTipoGasto } = useAppStore()

  const filteredGastos = gastosEmpresa.filter((gasto) => {
    const tipo = tiposGasto.find((t) => t.id === gasto.tipoGastoId)
    return (
      searchTerm === "" ||
      gasto.concepto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tipo?.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const handleAgregarGasto = () => {
    if (!tipoGastoId || !conceptoGasto || !montoGasto) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    const newGasto = {
      id: Math.random().toString(36).substr(2, 9),
      tipoGastoId,
      concepto: conceptoGasto,
      monto: parseFloat(montoGasto),
      fecha: new Date(fechaGasto),
      comprobante: comprobanteGasto || undefined,
    }

    addGastoEmpresa(newGasto)
    toast.success("Gasto registrado exitosamente")
    setGastoDialogOpen(false)
    resetGastoForm()
  }

  const handleAgregarTipoGasto = () => {
    if (!nombreTipoGasto) {
      toast.error("Por favor ingresa un nombre para el tipo de gasto")
      return
    }

    const newTipoGasto = {
      id: Math.random().toString(36).substr(2, 9),
      nombre: nombreTipoGasto,
      descripcion: descripcionTipoGasto || undefined,
      activo: true,
    }

    addTipoGasto(newTipoGasto)
    toast.success("Tipo de gasto creado exitosamente")
    setTipoGastoDialogOpen(false)
    resetTipoGastoForm()
  }

  const resetGastoForm = () => {
    setTipoGastoId("")
    setConceptoGasto("")
    setMontoGasto("")
    setFechaGasto(new Date().toISOString().split("T")[0])
    setComprobanteGasto("")
  }

  const resetTipoGastoForm = () => {
    setNombreTipoGasto("")
    setDescripcionTipoGasto("")
  }

  const handleToggleTipoGasto = (id: string, activo: boolean) => {
    updateTipoGasto(id, { activo: !activo })
    toast.success(activo ? "Tipo de gasto desactivado" : "Tipo de gasto activado")
  }

  // Calcular totales
  const totalGastos = gastosEmpresa.reduce((sum, g) => sum + g.monto, 0)
  const gastosEsteMes = gastosEmpresa.filter((g) => {
    const fecha = new Date(g.fecha)
    const hoy = new Date()
    return fecha.getMonth() === hoy.getMonth() && fecha.getFullYear() === hoy.getFullYear()
  })
  const totalEsteMes = gastosEsteMes.reduce((sum, g) => sum + g.monto, 0)

  // Gastos por tipo
  const gastosPorTipo = tiposGasto.map((tipo) => {
    const gastosDelTipo = gastosEmpresa.filter((g) => g.tipoGastoId === tipo.id)
    const total = gastosDelTipo.reduce((sum, g) => sum + g.monto, 0)
    return {
      tipo,
      total,
      cantidad: gastosDelTipo.length,
    }
  })

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gastos de Empresa</h1>
            <p className="text-muted-foreground">Gestión de gastos operativos y tipos de gasto</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Gastos</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalGastos.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{gastosEmpresa.length} gastos registrados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gastos Este Mes</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalEsteMes.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{gastosEsteMes.length} gastos en el mes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tipos de Gasto</CardTitle>
              <Tag className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tiposGasto.filter((t) => t.activo).length}</div>
              <p className="text-xs text-muted-foreground">
                {tiposGasto.length} tipos en total
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="gastos" className="space-y-4">
          <TabsList>
            <TabsTrigger value="gastos">Gastos</TabsTrigger>
            <TabsTrigger value="tipos">Tipos de Gasto</TabsTrigger>
            <TabsTrigger value="resumen">Resumen por Tipo</TabsTrigger>
          </TabsList>

          <TabsContent value="gastos" className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar gastos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 pl-12 text-base"
                />
              </div>
              <Button onClick={() => setGastoDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Gasto
              </Button>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Concepto</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Comprobante</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredGastos.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8">
                        <div className="flex flex-col items-center justify-center text-center">
                          <TrendingDown className="h-12 w-12 text-muted-foreground mb-2" />
                          <p className="text-muted-foreground">No hay gastos registrados</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredGastos.map((gasto) => {
                      const tipo = tiposGasto.find((t) => t.id === gasto.tipoGastoId)
                      return (
                        <TableRow key={gasto.id}>
                          <TableCell>{new Date(gasto.fecha).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{tipo?.nombre || "N/A"}</Badge>
                          </TableCell>
                          <TableCell className="font-medium">{gasto.concepto}</TableCell>
                          <TableCell className="text-red-600 font-semibold">
                            ${gasto.monto.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {gasto.comprobante || "-"}
                          </TableCell>
                        </TableRow>
                      )
                    })
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="tipos" className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={() => setTipoGastoDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Tipo de Gasto
              </Button>
            </div>

            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nombre</TableHead>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tiposGasto.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8">
                        <div className="flex flex-col items-center justify-center text-center">
                          <Tag className="h-12 w-12 text-muted-foreground mb-2" />
                          <p className="text-muted-foreground">No hay tipos de gasto definidos</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    tiposGasto.map((tipo) => (
                      <TableRow key={tipo.id}>
                        <TableCell className="font-medium">{tipo.nombre}</TableCell>
                        <TableCell className="text-muted-foreground">{tipo.descripcion || "-"}</TableCell>
                        <TableCell>
                          <Badge className={tipo.activo ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                            {tipo.activo ? "Activo" : "Inactivo"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleTipoGasto(tipo.id, tipo.activo)}
                          >
                            {tipo.activo ? "Desactivar" : "Activar"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="resumen" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gastosPorTipo.map(({ tipo, total, cantidad }) => (
                <Card key={tipo.id}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Tag className="h-5 w-5 text-primary" />
                      {tipo.nombre}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Total gastado</span>
                        <span className="text-2xl font-bold text-red-600">${total.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Cantidad de gastos</span>
                        <span className="text-lg font-semibold">{cantidad}</span>
                      </div>
                      {cantidad > 0 && (
                        <div className="flex justify-between items-center pt-2 border-t">
                          <span className="text-sm text-muted-foreground">Promedio</span>
                          <span className="text-sm font-medium">
                            ${(total / cantidad).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Dialog Nuevo Gasto */}
        <Dialog open={gastoDialogOpen} onOpenChange={setGastoDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Gasto</DialogTitle>
              <DialogDescription>Agrega un nuevo gasto operativo de la empresa</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Tipo de Gasto</Label>
                <Select value={tipoGastoId} onValueChange={setTipoGastoId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {tiposGasto
                      .filter((t) => t.activo)
                      .map((tipo) => (
                        <SelectItem key={tipo.id} value={tipo.id}>
                          {tipo.nombre}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Concepto</Label>
                <Input
                  placeholder="Descripción del gasto"
                  value={conceptoGasto}
                  onChange={(e) => setConceptoGasto(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Monto</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={montoGasto}
                    onChange={(e) => setMontoGasto(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Fecha</Label>
                  <Input type="date" value={fechaGasto} onChange={(e) => setFechaGasto(e.target.value)} />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Comprobante (Opcional)</Label>
                <Input
                  placeholder="Número de comprobante"
                  value={comprobanteGasto}
                  onChange={(e) => setComprobanteGasto(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setGastoDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAgregarGasto} className="bg-gradient-impulse">
                Registrar Gasto
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialog Nuevo Tipo de Gasto */}
        <Dialog open={tipoGastoDialogOpen} onOpenChange={setTipoGastoDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Tipo de Gasto</DialogTitle>
              <DialogDescription>Define un nuevo tipo de gasto para categorizar los gastos de la empresa</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Nombre</Label>
                <Input
                  placeholder="Ej: Servicios, Sueldos, Marketing..."
                  value={nombreTipoGasto}
                  onChange={(e) => setNombreTipoGasto(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Descripción (Opcional)</Label>
                <Input
                  placeholder="Descripción del tipo de gasto"
                  value={descripcionTipoGasto}
                  onChange={(e) => setDescripcionTipoGasto(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setTipoGastoDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleAgregarTipoGasto} className="bg-gradient-impulse">
                Crear Tipo
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
