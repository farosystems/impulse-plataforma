"use client"

import type React from "react"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import type { Plan } from "@/lib/types"

interface PlanDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  plan?: Plan
}

export function PlanDialog({ open, onOpenChange, plan }: PlanDialogProps) {
  const addPlan = useAppStore((state) => state.addPlan)
  const updatePlan = useAppStore((state) => state.updatePlan)

  const [formData, setFormData] = useState({
    nombre: plan?.nombre || "",
    descripcion: plan?.descripcion || "",
    precio: plan?.precio || 0,
    activo: plan?.activo ?? true,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (plan) {
      updatePlan(plan.id, formData)
    } else {
      const newPlan: Plan = {
        id: `plan-${Date.now()}`,
        ...formData,
        conceptos: [],
        fechaCreacion: new Date(),
      }
      addPlan(newPlan)
    }

    onOpenChange(false)
    setFormData({ nombre: "", descripcion: "", precio: 0, activo: true })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{plan ? "Editar Plan" : "Nuevo Plan"}</DialogTitle>
          <DialogDescription>
            {plan ? "Modifica los datos del plan" : "Crea un nuevo plan de marketing"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre del Plan</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              placeholder="Plan Básico"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              placeholder="Describe los servicios incluidos en este plan"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="precio">Precio Mensual</Label>
            <Input
              id="precio"
              type="number"
              value={formData.precio}
              onChange={(e) => setFormData({ ...formData, precio: Number(e.target.value) })}
              placeholder="15000"
              required
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="activo">Plan Activo</Label>
              <p className="text-sm text-muted-foreground">El plan estará disponible para asignar a clientes</p>
            </div>
            <Switch
              id="activo"
              checked={formData.activo}
              onCheckedChange={(checked) => setFormData({ ...formData, activo: checked })}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-impulse">
              {plan ? "Guardar Cambios" : "Crear Plan"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
