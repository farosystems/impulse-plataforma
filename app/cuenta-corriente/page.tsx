"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, CreditCard, DollarSign, Calendar, Plus } from "lucide-react"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

export default function CuentaCorrientePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCliente, setSelectedCliente] = useState<string>("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedCuota, setSelectedCuota] = useState<string>("")
  const [montoPago, setMontoPago] = useState("")
  const [metodoPago, setMetodoPago] = useState("")
  const [comprobante, setComprobante] = useState("")

  const { clientes, cuotas, pagos, conceptos, getCliente, addPago, updateCuota, getPagosByCuota } =
    useAppStore()

  const filteredCuotas = cuotas.filter((cuota) => {
    const cliente = getCliente(cuota.clienteId)
    const matchesCliente = selectedCliente === "all" || cuota.clienteId === selectedCliente
    const matchesSearch =
      searchTerm === "" || cliente?.empresa.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCliente && matchesSearch
  })

  const handleRegistrarPago = () => {
    if (!selectedCuota || !montoPago || !metodoPago) {
      toast.error("Por favor completa todos los campos obligatorios")
      return
    }

    const cuota = cuotas.find((c) => c.id === selectedCuota)
    if (!cuota) {
      toast.error("Cuota no encontrada")
      return
    }

    const newPago = {
      id: Math.random().toString(36).substr(2, 9),
      cuotaId: selectedCuota,
      monto: parseFloat(montoPago),
      fechaPago: new Date(),
      metodoPago,
      comprobante: comprobante || undefined,
    }

    addPago(newPago)

    // Actualizar estado de la cuota
    const pagosTotales = getPagosByCuota(selectedCuota).reduce((sum, p) => sum + p.monto, 0) + newPago.monto
    if (pagosTotales >= cuota.monto) {
      updateCuota(selectedCuota, { estado: "pagada" })
    }

    toast.success("Pago registrado exitosamente")
    setDialogOpen(false)
    resetForm()
  }

  const resetForm = () => {
    setSelectedCuota("")
    setMontoPago("")
    setMetodoPago("")
    setComprobante("")
  }

  const calcularSaldo = (cuotaId: string) => {
    const cuota = cuotas.find((c) => c.id === cuotaId)
    if (!cuota) return 0
    const pagosTotales = getPagosByCuota(cuotaId).reduce((sum, p) => sum + p.monto, 0)
    return cuota.monto - pagosTotales
  }

  const estadoBadge = (estado: string) => {
    const variants = {
      pendiente: "bg-yellow-100 text-yellow-800 border-yellow-300",
      pagada: "bg-green-100 text-green-800 border-green-300",
      vencida: "bg-red-100 text-red-800 border-red-300",
    }
    return variants[estado as keyof typeof variants] || variants.pendiente
  }

  // Calcular totales por cliente seleccionado
  const cuotasCliente = selectedCliente === "all" ? cuotas : cuotas.filter((c) => c.clienteId === selectedCliente)
  const totalFacturado = cuotasCliente.reduce((sum, c) => sum + c.monto, 0)
  const totalCobrado = cuotasCliente
    .map((c) => getPagosByCuota(c.id).reduce((sum, p) => sum + p.monto, 0))
    .reduce((sum, val) => sum + val, 0)
  const saldoPendiente = totalFacturado - totalCobrado

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Cuenta Corriente</h1>
            <p className="text-muted-foreground">Seguimiento de pagos y saldos de clientes</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
            <Plus className="mr-2 h-4 w-4" />
            Registrar Pago
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Facturado</CardTitle>
              <Calendar className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalFacturado.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{cuotasCliente.length} cuotas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Cobrado</CardTitle>
              <DollarSign className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalCobrado.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {((totalCobrado / totalFacturado) * 100 || 0).toFixed(1)}% del total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saldo Pendiente</CardTitle>
              <CreditCard className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${saldoPendiente.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {((saldoPendiente / totalFacturado) * 100 || 0).toFixed(1)}% pendiente
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-12 pl-12 text-base"
            />
          </div>
          <Select value={selectedCliente} onValueChange={setSelectedCliente}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Filtrar por cliente" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los clientes</SelectItem>
              {clientes.map((cliente) => (
                <SelectItem key={cliente.id} value={cliente.id}>
                  {cliente.empresa}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Concepto</TableHead>
                <TableHead>Período</TableHead>
                <TableHead>Monto Total</TableHead>
                <TableHead>Pagado</TableHead>
                <TableHead>Saldo</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCuotas.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center text-center">
                      <CreditCard className="h-12 w-12 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No hay movimientos registrados</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCuotas.map((cuota) => {
                  const cliente = getCliente(cuota.clienteId)
                  const concepto = conceptos.find((c) => c.id === cuota.conceptoId)
                  const pagado = getPagosByCuota(cuota.id).reduce((sum, p) => sum + p.monto, 0)
                  const saldo = calcularSaldo(cuota.id)

                  return (
                    <TableRow key={cuota.id}>
                      <TableCell className="font-medium">{cliente?.empresa}</TableCell>
                      <TableCell>{concepto?.nombre || "N/A"}</TableCell>
                      <TableCell>
                        {cuota.mes}/{cuota.año}
                      </TableCell>
                      <TableCell>${cuota.monto.toLocaleString()}</TableCell>
                      <TableCell className="text-green-600 font-medium">${pagado.toLocaleString()}</TableCell>
                      <TableCell className={saldo > 0 ? "text-orange-600 font-medium" : "text-gray-500"}>
                        ${saldo.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={estadoBadge(cuota.estado)}>{cuota.estado}</Badge>
                      </TableCell>
                      <TableCell>
                        {cuota.estado !== "pagada" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedCuota(cuota.id)
                              setMontoPago(saldo.toString())
                              setDialogOpen(true)
                            }}
                          >
                            Pagar
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </Card>

        {/* Dialog Registrar Pago */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Pago</DialogTitle>
              <DialogDescription>Registra un pago para una cuota pendiente</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Cuota</Label>
                <Select value={selectedCuota} onValueChange={setSelectedCuota}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una cuota" />
                  </SelectTrigger>
                  <SelectContent>
                    {cuotas
                      .filter((c) => c.estado !== "pagada")
                      .map((cuota) => {
                        const cliente = getCliente(cuota.clienteId)
                        const concepto = conceptos.find((c) => c.id === cuota.conceptoId)
                        const saldo = calcularSaldo(cuota.id)
                        return (
                          <SelectItem key={cuota.id} value={cuota.id}>
                            {cliente?.empresa} - {concepto?.nombre} ({cuota.mes}/{cuota.año}) - Saldo: $
                            {saldo.toLocaleString()}
                          </SelectItem>
                        )
                      })}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Monto del Pago</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={montoPago}
                  onChange={(e) => setMontoPago(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Método de Pago</Label>
                <Select value={metodoPago} onValueChange={setMetodoPago}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona método" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="efectivo">Efectivo</SelectItem>
                    <SelectItem value="transferencia">Transferencia</SelectItem>
                    <SelectItem value="tarjeta">Tarjeta</SelectItem>
                    <SelectItem value="cheque">Cheque</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Comprobante (Opcional)</Label>
                <Input
                  placeholder="Número de comprobante"
                  value={comprobante}
                  onChange={(e) => setComprobante(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleRegistrarPago} className="bg-gradient-impulse">
                Registrar Pago
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
