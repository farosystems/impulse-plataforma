"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppStore } from "@/lib/store"
import type { Cliente, Contacto } from "@/lib/types"
import { Plus, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ClienteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  cliente?: Cliente
}

export function ClienteDialog({ open, onOpenChange, cliente }: ClienteDialogProps) {
  const addCliente = useAppStore((state) => state.addCliente)
  const updateCliente = useAppStore((state) => state.updateCliente)
  const planes = useAppStore((state) => state.planes)

  const [formData, setFormData] = useState<Partial<Cliente>>(
    cliente || {
      empresa: "",
      representante: "",
      contactos: [],
      rubro: "",
      planId: "",
      recibeReporte: true,
      activo: true,
    },
  )

  const [contactos, setContactos] = useState<Contacto[]>(cliente?.contactos || [])
  const [newContacto, setNewContacto] = useState<Partial<Contacto>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const clienteData: Cliente = {
      id: cliente?.id || `cliente-${Date.now()}`,
      empresa: formData.empresa || "",
      representante: formData.representante || "",
      contactos,
      rubro: formData.rubro || "",
      fechaAlta: cliente?.fechaAlta || new Date(),
      planId: formData.planId || "",
      recibeReporte: formData.recibeReporte ?? true,
      activo: formData.activo ?? true,
    }

    if (cliente) {
      updateCliente(cliente.id, clienteData)
    } else {
      addCliente(clienteData)
    }

    onOpenChange(false)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      empresa: "",
      representante: "",
      contactos: [],
      rubro: "",
      planId: "",
      recibeReporte: true,
      activo: true,
    })
    setContactos([])
  }

  const addContacto = () => {
    if (newContacto.nombre && newContacto.email) {
      setContactos([
        ...contactos,
        {
          id: `contacto-${Date.now()}`,
          nombre: newContacto.nombre,
          email: newContacto.email,
          telefono: newContacto.telefono,
          cargo: newContacto.cargo,
        },
      ])
      setNewContacto({})
    }
  }

  const removeContacto = (id: string) => {
    setContactos(contactos.filter((c) => c.id !== id))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-gradient-impulse">{cliente ? "Editar Cliente" : "Nuevo Cliente"}</DialogTitle>
          <DialogDescription>
            {cliente ? "Modifica la información del cliente" : "Completa los datos del nuevo cliente"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="empresa">Empresa *</Label>
              <Input
                id="empresa"
                value={formData.empresa}
                onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                placeholder="Nombre de la empresa"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="representante">Representante *</Label>
              <Input
                id="representante"
                value={formData.representante}
                onChange={(e) => setFormData({ ...formData, representante: e.target.value })}
                placeholder="Nombre del representante"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rubro">Rubro *</Label>
              <Input
                id="rubro"
                value={formData.rubro}
                onChange={(e) => setFormData({ ...formData, rubro: e.target.value })}
                placeholder="Ej: Tecnología, Retail, etc."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="plan">Plan *</Label>
              <Select value={formData.planId} onValueChange={(value) => setFormData({ ...formData, planId: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un plan" />
                </SelectTrigger>
                <SelectContent>
                  {planes
                    .filter((p) => p.activo)
                    .map((plan) => (
                      <SelectItem key={plan.id} value={plan.id}>
                        {plan.nombre} - ${plan.precio.toLocaleString()}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="recibeReporte">Recibe Reportes</Label>
              <p className="text-sm text-muted-foreground">El cliente recibirá reportes mensuales por email</p>
            </div>
            <Switch
              id="recibeReporte"
              checked={formData.recibeReporte}
              onCheckedChange={(checked) => setFormData({ ...formData, recibeReporte: checked })}
            />
          </div>

          <Card className="border-l-4 border-l-primary">
            <CardHeader>
              <CardTitle className="text-base">Contactos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                <Input
                  placeholder="Nombre *"
                  value={newContacto.nombre || ""}
                  onChange={(e) => setNewContacto({ ...newContacto, nombre: e.target.value })}
                />
                <Input
                  placeholder="Email *"
                  type="email"
                  value={newContacto.email || ""}
                  onChange={(e) => setNewContacto({ ...newContacto, email: e.target.value })}
                />
                <Input
                  placeholder="Teléfono"
                  value={newContacto.telefono || ""}
                  onChange={(e) => setNewContacto({ ...newContacto, telefono: e.target.value })}
                />
                <Input
                  placeholder="Cargo"
                  value={newContacto.cargo || ""}
                  onChange={(e) => setNewContacto({ ...newContacto, cargo: e.target.value })}
                />
              </div>
              <Button type="button" onClick={addContacto} variant="outline" size="sm" className="w-full bg-transparent">
                <Plus className="mr-2 h-4 w-4" />
                Agregar Contacto
              </Button>

              {contactos.length > 0 && (
                <div className="space-y-2">
                  {contactos.map((contacto) => (
                    <div key={contacto.id} className="flex items-center justify-between rounded-lg border p-3">
                      <div className="flex-1">
                        <p className="font-medium">{contacto.nombre}</p>
                        <p className="text-sm text-muted-foreground">{contacto.email}</p>
                        {contacto.cargo && <p className="text-xs text-muted-foreground">{contacto.cargo}</p>}
                      </div>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeContacto(contacto.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-impulse hover:opacity-90">
              {cliente ? "Guardar Cambios" : "Crear Cliente"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
