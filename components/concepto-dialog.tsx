"use client"

import type React from "react"

import { useState } from "react"
import { useAppStore } from "@/lib/store"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { Concepto } from "@/lib/types"

interface ConceptoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  planId: string | null
  concepto?: Concepto
}

export function ConceptoDialog({ open, onOpenChange, planId, concepto }: ConceptoDialogProps) {
  const addConcepto = useAppStore((state) => state.addConcepto)
  const updateConcepto = useAppStore((state) => state.updateConcepto)

  const [formData, setFormData] = useState({
    nombre: concepto?.nombre || "",
    descripcion: concepto?.descripcion || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!planId) return

    if (concepto) {
      updateConcepto(concepto.id, formData)
    } else {
      const newConcepto: Concepto = {
        id: `concepto-${Date.now()}`,
        ...formData,
        planId,
        activo: true,
      }
      addConcepto(newConcepto)
    }

    onOpenChange(false)
    setFormData({ nombre: "", descripcion: "" })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{concepto ? "Editar Concepto" : "Nuevo Concepto"}</DialogTitle>
          <DialogDescription>
            {concepto ? "Modifica los datos del concepto" : "Agrega un nuevo concepto al plan"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombre">Nombre del Concepto</Label>
            <Input
              id="nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              placeholder="Gestión de Redes Sociales"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              placeholder="Describe el concepto"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-gradient-impulse">
              {concepto ? "Guardar Cambios" : "Crear Concepto"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
