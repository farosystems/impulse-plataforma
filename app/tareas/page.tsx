"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAppStore } from "@/lib/store"
import { CheckCircle2, Circle, Clock, Calendar, Plus, Sparkles } from "lucide-react"
import type { Tarea } from "@/lib/types"
import { TareaItem } from "@/components/tarea-item"
import { toast } from "sonner"

export default function TareasPage() {
  const clientes = useAppStore((state) => state.clientes)
  const tareas = useAppStore((state) => state.tareas)
  const addTarea = useAppStore((state) => state.addTarea)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedCliente, setSelectedCliente] = useState("")
  const [titulo, setTitulo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [fechaVencimiento, setFechaVencimiento] = useState("")

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  const handleCrearTarea = () => {
    if (!selectedCliente || !titulo) {
      toast.error("Debes seleccionar un cliente e ingresar un título")
      return
    }

    const nuevaTarea: Tarea = {
      id: crypto.randomUUID(),
      clienteId: selectedCliente,
      titulo,
      descripcion: descripcion || undefined,
      estado: "pendiente",
      fechaCreacion: new Date(),
      fechaVencimiento: fechaVencimiento ? new Date(fechaVencimiento) : undefined,
    }

    addTarea(nuevaTarea)
    toast.success("Tarea creada exitosamente")
    resetForm()
    setDialogOpen(false)
  }

  const resetForm = () => {
    setSelectedCliente("")
    setTitulo("")
    setDescripcion("")
    setFechaVencimiento("")
  }

  const tareasDelMes = tareas.filter((t) => {
    const fecha = new Date(t.fechaCreacion)
    return fecha.getMonth() + 1 === currentMonth && fecha.getFullYear() === currentYear
  })

  const tareasPendientes = tareasDelMes.filter((t) => t.estado === "pendiente")
  const tareasEnProgreso = tareasDelMes.filter((t) => t.estado === "en_progreso")
  const tareasCompletadas = tareasDelMes.filter((t) => t.estado === "completada")

  const getClienteNombre = (clienteId: string) => {
    const cliente = clientes.find((c) => c.id === clienteId)
    return cliente?.empresa || "Cliente desconocido"
  }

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
            <h1 className="text-3xl font-bold tracking-tight">Tareas</h1>
            <p className="text-muted-foreground">
              Gestiona las tareas de {monthNames[currentMonth - 1]} {currentYear}
            </p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Tarea
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
                <Circle className="h-4 w-4 text-yellow-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tareasPendientes.length}</div>
              <p className="text-xs text-muted-foreground">Tareas por iniciar</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">En Progreso</CardTitle>
                <Clock className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tareasEnProgreso.length}</div>
              <p className="text-xs text-muted-foreground">Tareas en curso</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Completadas</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{tareasCompletadas.length}</div>
              <p className="text-xs text-muted-foreground">
                {tareasDelMes.length > 0
                  ? `${Math.round((tareasCompletadas.length / tareasDelMes.length) * 100)}% del total`
                  : "0% del total"}
              </p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="pendientes" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pendientes">
              Pendientes
              {tareasPendientes.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {tareasPendientes.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="en_progreso">
              En Progreso
              {tareasEnProgreso.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {tareasEnProgreso.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="completadas">
              Completadas
              {tareasCompletadas.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {tareasCompletadas.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="todas">Todas</TabsTrigger>
          </TabsList>

          <TabsContent value="pendientes" className="space-y-4">
            {tareasPendientes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle2 className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay tareas pendientes</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {tareasPendientes.map((tarea) => (
                  <TareaItem key={tarea.id} tarea={tarea} clienteNombre={getClienteNombre(tarea.clienteId)} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="en_progreso" className="space-y-4">
            {tareasEnProgreso.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Clock className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay tareas en progreso</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {tareasEnProgreso.map((tarea) => (
                  <TareaItem key={tarea.id} tarea={tarea} clienteNombre={getClienteNombre(tarea.clienteId)} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="completadas" className="space-y-4">
            {tareasCompletadas.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Circle className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay tareas completadas este mes</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {tareasCompletadas.map((tarea) => (
                  <TareaItem key={tarea.id} tarea={tarea} clienteNombre={getClienteNombre(tarea.clienteId)} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="todas" className="space-y-4">
            {tareasDelMes.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Calendar className="mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground">No hay tareas para este mes</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {tareasDelMes.map((tarea) => (
                  <TareaItem key={tarea.id} tarea={tarea} clienteNombre={getClienteNombre(tarea.clienteId)} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Dialog Nueva Tarea */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gradient-impulse p-2.5">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-2xl">Nueva Tarea</DialogTitle>
                  <DialogDescription>
                    Crea una tarea personalizada para un cliente
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="cliente" className="text-base font-semibold">
                  Cliente
                </Label>
                <Select value={selectedCliente} onValueChange={setSelectedCliente}>
                  <SelectTrigger id="cliente" className="h-11">
                    <SelectValue placeholder="Selecciona un cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    {clientes.filter(c => c.activo).map((cliente) => (
                      <SelectItem key={cliente.id} value={cliente.id}>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{cliente.empresa}</span>
                          <span className="text-xs text-muted-foreground">• {cliente.representante}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="titulo" className="text-base font-semibold">
                  Título
                </Label>
                <Input
                  id="titulo"
                  placeholder="Ej: Diseñar posts para Instagram"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion" className="text-base font-semibold">
                  Descripción <span className="text-muted-foreground font-normal">(Opcional)</span>
                </Label>
                <Textarea
                  id="descripcion"
                  placeholder="Agrega más detalles sobre la tarea..."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="min-h-[100px] resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaVencimiento" className="text-base font-semibold">
                  Fecha de Vencimiento <span className="text-muted-foreground font-normal">(Opcional)</span>
                </Label>
                <Input
                  id="fechaVencimiento"
                  type="date"
                  value={fechaVencimiento}
                  onChange={(e) => setFechaVencimiento(e.target.value)}
                  className="h-11"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {selectedCliente && titulo && (
                <div className="rounded-lg bg-gradient-impulse-soft p-4 space-y-2 border border-primary/20">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Vista Previa</span>
                  </div>
                  <div className="space-y-1.5 pl-6">
                    <p className="text-sm">
                      <span className="text-muted-foreground">Cliente:</span>{" "}
                      <span className="font-medium">
                        {clientes.find(c => c.id === selectedCliente)?.empresa}
                      </span>
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Tarea:</span>{" "}
                      <span className="font-medium">{titulo}</span>
                    </p>
                    {fechaVencimiento && (
                      <p className="text-sm">
                        <span className="text-muted-foreground">Vence:</span>{" "}
                        <span className="font-medium">
                          {new Date(fechaVencimiento).toLocaleDateString('es-ES', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                variant="outline"
                onClick={() => {
                  resetForm()
                  setDialogOpen(false)
                }}
              >
                Cancelar
              </Button>
              <Button
                onClick={handleCrearTarea}
                className="bg-gradient-impulse hover:opacity-90"
                disabled={!selectedCliente || !titulo}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                Crear Tarea
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
