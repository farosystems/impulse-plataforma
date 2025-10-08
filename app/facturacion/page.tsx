"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, FileText, CheckCircle, AlertCircle, Filter, X, CheckSquare, Square } from "lucide-react"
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
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

export default function FacturacionPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [generarCuotasOpen, setGenerarCuotasOpen] = useState(false)

  // Estados para el popup de generación
  const [clienteSearch, setClienteSearch] = useState("")
  const [filtroEstado, setFiltroEstado] = useState<"all" | "activo" | "inactivo">("all")
  const [selectedClientes, setSelectedClientes] = useState<string[]>([])
  const [selectedConceptos, setSelectedConceptos] = useState<string[]>([])
  const [fechaVencimiento, setFechaVencimiento] = useState("")

  const { clientes, cuotas, conceptos, planes, addCuota, getCliente } = useAppStore()

  const filteredCuotas = cuotas.filter((cuota) => {
    const cliente = getCliente(cuota.clienteId)
    return (
      cliente?.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      searchTerm === ""
    )
  })

  // Filtrado de clientes para el popup
  const filteredClientesPopup = useMemo(() => {
    return clientes.filter((cliente) => {
      const matchesSearch = cliente.empresa.toLowerCase().includes(clienteSearch.toLowerCase()) ||
                          cliente.representante.toLowerCase().includes(clienteSearch.toLowerCase())
      const matchesEstado = filtroEstado === "all" ||
                           (filtroEstado === "activo" && cliente.activo) ||
                           (filtroEstado === "inactivo" && !cliente.activo)
      return matchesSearch && matchesEstado
    })
  }, [clientes, clienteSearch, filtroEstado])

  const handleGenerarCuotas = () => {
    if (selectedClientes.length === 0) {
      toast.error("Debes seleccionar al menos un cliente")
      return
    }
    if (selectedConceptos.length === 0) {
      toast.error("Debes seleccionar al menos un concepto")
      return
    }
    if (!fechaVencimiento) {
      toast.error("Debes especificar una fecha de vencimiento")
      return
    }

    let cuotasGeneradas = 0
    const fechaVenc = new Date(fechaVencimiento)
    const mesVenc = fechaVenc.getMonth() + 1
    const añoVenc = fechaVenc.getFullYear()

    selectedClientes.forEach((clienteId) => {
      const cliente = clientes.find(c => c.id === clienteId)
      if (!cliente) return

      const plan = planes.find(p => p.id === cliente.planId)

      selectedConceptos.forEach((conceptoId) => {
        const concepto = conceptos.find(c => c.id === conceptoId)
        if (!concepto) return

        // Usar el precio del plan como monto base
        const monto = plan?.precio || 0

        const newCuota = {
          id: Math.random().toString(36).substr(2, 9),
          clienteId,
          conceptoId,
          monto,
          mes: mesVenc,
          año: añoVenc,
          fechaEmision: new Date(),
          fechaVencimiento: fechaVenc,
          estado: "pendiente" as const,
        }

        addCuota(newCuota)
        cuotasGeneradas++
      })
    })

    toast.success(`${cuotasGeneradas} cuota(s) generada(s) exitosamente`)
    resetForm()
    setGenerarCuotasOpen(false)
  }

  const resetForm = () => {
    setSelectedClientes([])
    setSelectedConceptos([])
    setClienteSearch("")
    setFiltroEstado("all")
    setFechaVencimiento("")
  }

  const toggleClienteSelection = (clienteId: string) => {
    setSelectedClientes((prev) =>
      prev.includes(clienteId) ? prev.filter((id) => id !== clienteId) : [...prev, clienteId]
    )
  }

  const toggleConceptoSelection = (conceptoId: string) => {
    setSelectedConceptos((prev) =>
      prev.includes(conceptoId) ? prev.filter((id) => id !== conceptoId) : [...prev, conceptoId]
    )
  }

  const seleccionarTodosClientes = () => {
    if (selectedClientes.length === filteredClientesPopup.length) {
      setSelectedClientes([])
    } else {
      setSelectedClientes(filteredClientesPopup.map(c => c.id))
    }
  }

  const seleccionarTodosConceptos = () => {
    if (selectedConceptos.length === conceptos.filter(c => c.activo).length) {
      setSelectedConceptos([])
    } else {
      setSelectedConceptos(conceptos.filter(c => c.activo).map(c => c.id))
    }
  }

  const estadoBadge = (estado: string) => {
    const variants = {
      pendiente: "bg-yellow-100 text-yellow-800 border-yellow-300",
      pagada: "bg-green-100 text-green-800 border-green-300",
      vencida: "bg-red-100 text-red-800 border-red-300",
    }
    return variants[estado as keyof typeof variants] || variants.pendiente
  }

  const totalPendiente = cuotas.filter((c) => c.estado === "pendiente").reduce((sum, c) => sum + c.monto, 0)
  const totalPagado = cuotas.filter((c) => c.estado === "pagada").reduce((sum, c) => sum + c.monto, 0)
  const totalVencido = cuotas.filter((c) => c.estado === "vencida").reduce((sum, c) => sum + c.monto, 0)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Facturación</h1>
            <p className="text-muted-foreground">Gestión de cuotas y facturación de clientes</p>
          </div>
          <Button
            onClick={() => setGenerarCuotasOpen(true)}
            className="bg-gradient-impulse hover:opacity-90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Generar Cuotas
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pendiente</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalPendiente.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {cuotas.filter((c) => c.estado === "pendiente").length} cuotas pendientes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cobrado</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalPagado.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {cuotas.filter((c) => c.estado === "pagada").length} cuotas pagadas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Vencido</CardTitle>
              <FileText className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalVencido.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {cuotas.filter((c) => c.estado === "vencida").length} cuotas vencidas
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 pl-12 text-base"
          />
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Concepto</TableHead>
                <TableHead>Período</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead>Saldo</TableHead>
                <TableHead>Vencimiento</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCuotas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center text-center">
                      <FileText className="h-12 w-12 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No hay cuotas registradas</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCuotas.map((cuota) => {
                  const cliente = getCliente(cuota.clienteId)
                  const concepto = conceptos.find((c) => c.id === cuota.conceptoId)
                  const plan = planes.find(p => p.id === cliente?.planId)
                  // El saldo sería el monto menos lo pagado (por ahora igual al monto)
                  const saldo = cuota.estado === "pagada" ? 0 : cuota.monto

                  return (
                    <TableRow key={cuota.id}>
                      <TableCell className="font-medium">{cliente?.empresa}</TableCell>
                      <TableCell>{plan?.nombre || "N/A"}</TableCell>
                      <TableCell>{concepto?.nombre || "N/A"}</TableCell>
                      <TableCell>
                        {cuota.mes}/{cuota.año}
                      </TableCell>
                      <TableCell>${cuota.monto.toLocaleString()}</TableCell>
                      <TableCell className={saldo > 0 ? "text-orange-600 font-medium" : "text-gray-500"}>
                        ${saldo.toLocaleString()}
                      </TableCell>
                      <TableCell>{new Date(cuota.fechaVencimiento).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={estadoBadge(cuota.estado)}>{cuota.estado}</Badge>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </Card>

        {/* Dialog Generación de Cuotas */}
        <Dialog open={generarCuotasOpen} onOpenChange={setGenerarCuotasOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle>Generar Cuotas</DialogTitle>
              <DialogDescription>
                Selecciona los clientes y conceptos para generar las cuotas
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-2 gap-6 flex-1 overflow-hidden">
              {/* Panel Izquierdo - Clientes */}
              <div className="space-y-4 flex flex-col overflow-hidden">
                <div>
                  <Label className="text-base font-semibold">1. Seleccionar Clientes</Label>
                  <p className="text-sm text-muted-foreground">
                    {selectedClientes.length} cliente(s) seleccionado(s)
                  </p>
                </div>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Buscar clientes..."
                    value={clienteSearch}
                    onChange={(e) => setClienteSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Select value={filtroEstado} onValueChange={(value: any) => setFiltroEstado(value)}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos</SelectItem>
                      <SelectItem value="activo">Activos</SelectItem>
                      <SelectItem value="inactivo">Inactivos</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={seleccionarTodosClientes}
                    className="ml-auto"
                    title={selectedClientes.length === filteredClientesPopup.length ? "Deseleccionar todos" : "Seleccionar todos"}
                  >
                    {selectedClientes.length === filteredClientesPopup.length ? (
                      <Square className="h-5 w-5" />
                    ) : (
                      <CheckSquare className="h-5 w-5" />
                    )}
                  </Button>
                </div>

                <Separator />

                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-2">
                    {filteredClientesPopup.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        No se encontraron clientes
                      </div>
                    ) : (
                      filteredClientesPopup.map((cliente) => {
                        const plan = planes.find(p => p.id === cliente.planId)
                        return (
                          <div
                            key={cliente.id}
                            className={`flex items-start space-x-3 rounded-lg border p-3 transition-colors cursor-pointer hover:bg-accent ${
                              selectedClientes.includes(cliente.id) ? "bg-gradient-impulse-soft border-primary" : ""
                            }`}
                            onClick={() => toggleClienteSelection(cliente.id)}
                          >
                            <Checkbox
                              id={`cliente-${cliente.id}`}
                              checked={selectedClientes.includes(cliente.id)}
                              onCheckedChange={() => toggleClienteSelection(cliente.id)}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="flex-1 space-y-1">
                              <label
                                htmlFor={`cliente-${cliente.id}`}
                                className="text-sm font-medium leading-none cursor-pointer"
                              >
                                {cliente.empresa}
                              </label>
                              <p className="text-xs text-muted-foreground">
                                {cliente.representante} • {plan?.nombre || "Sin plan"}
                              </p>
                              <div className="flex items-center gap-2">
                                <Badge variant={cliente.activo ? "default" : "secondary"} className="text-xs">
                                  {cliente.activo ? "Activo" : "Inactivo"}
                                </Badge>
                                {plan && (
                                  <span className="text-xs font-semibold text-primary">
                                    ${plan.precio.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </ScrollArea>
              </div>

              {/* Panel Derecho - Conceptos y Configuración */}
              <div className="space-y-4 flex flex-col overflow-hidden">
                <div>
                  <Label className="text-base font-semibold">2. Seleccionar Conceptos</Label>
                  <p className="text-sm text-muted-foreground">
                    {selectedConceptos.length} concepto(s) seleccionado(s)
                  </p>
                </div>

                <div className="flex items-center justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={seleccionarTodosConceptos}
                    title={selectedConceptos.length === conceptos.filter(c => c.activo).length ? "Deseleccionar todos" : "Seleccionar todos"}
                  >
                    {selectedConceptos.length === conceptos.filter(c => c.activo).length ? (
                      <Square className="h-5 w-5" />
                    ) : (
                      <CheckSquare className="h-5 w-5" />
                    )}
                  </Button>
                </div>

                <ScrollArea className="h-64 pr-4">
                  <div className="space-y-2">
                    {conceptos.filter(c => c.activo).length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        No hay conceptos disponibles
                      </div>
                    ) : (
                      conceptos.filter(c => c.activo).map((concepto) => {
                        const plan = planes.find(p => p.id === concepto.planId)
                        return (
                          <div
                            key={concepto.id}
                            className={`flex items-start space-x-3 rounded-lg border p-3 transition-colors cursor-pointer hover:bg-accent ${
                              selectedConceptos.includes(concepto.id) ? "bg-gradient-impulse-soft border-primary" : ""
                            }`}
                            onClick={() => toggleConceptoSelection(concepto.id)}
                          >
                            <Checkbox
                              id={`concepto-${concepto.id}`}
                              checked={selectedConceptos.includes(concepto.id)}
                              onCheckedChange={() => toggleConceptoSelection(concepto.id)}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="flex-1 space-y-1">
                              <label
                                htmlFor={`concepto-${concepto.id}`}
                                className="text-sm font-medium leading-none cursor-pointer"
                              >
                                {concepto.nombre}
                              </label>
                              <p className="text-xs text-muted-foreground">{concepto.descripcion}</p>
                              {plan && (
                                <Badge variant="outline" className="text-xs">
                                  {plan.nombre}
                                </Badge>
                              )}
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </ScrollArea>

                <Separator />

                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-semibold">3. Configuración</Label>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="fechaVencimiento">Fecha de Vencimiento</Label>
                    <Input
                      id="fechaVencimiento"
                      type="date"
                      value={fechaVencimiento}
                      onChange={(e) => setFechaVencimiento(e.target.value)}
                    />
                  </div>

                  {selectedClientes.length > 0 && selectedConceptos.length > 0 && (
                    <div className="rounded-lg bg-muted p-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Total de cuotas a generar:</span>
                        <span className="font-bold text-lg">
                          {selectedClientes.length * selectedConceptos.length}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {selectedClientes.length} cliente(s) × {selectedConceptos.length} concepto(s)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <DialogFooter className="border-t pt-4">
              <Button variant="outline" onClick={() => {
                resetForm()
                setGenerarCuotasOpen(false)
              }}>
                Cancelar
              </Button>
              <Button
                onClick={handleGenerarCuotas}
                className="bg-gradient-impulse"
                disabled={selectedClientes.length === 0 || selectedConceptos.length === 0 || !fechaVencimiento}
              >
                Generar Cuotas
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
