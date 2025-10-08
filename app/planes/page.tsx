"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { useAppStore } from "@/lib/store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Package, Edit, Trash2 } from "lucide-react"
import { PlanDialog } from "@/components/plan-dialog"
import { ConceptoDialog } from "@/components/concepto-dialog"
import { Badge } from "@/components/ui/badge"

export default function PlanesPage() {
  const planes = useAppStore((state) => state.planes)
  const conceptos = useAppStore((state) => state.conceptos)
  const deletePlan = useAppStore((state) => state.deletePlan)
  const deleteConcepto = useAppStore((state) => state.deleteConcepto)
  const [planDialogOpen, setPlanDialogOpen] = useState(false)
  const [conceptoDialogOpen, setConceptoDialogOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Planes y Conceptos</h1>
            <p className="text-muted-foreground">Gestiona los planes de marketing y sus conceptos asociados</p>
          </div>
          <Button onClick={() => setPlanDialogOpen(true)} className="bg-gradient-impulse">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Plan
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {planes.map((plan) => {
            const planConceptos = conceptos.filter((c) => c.planId === plan.id)
            return (
              <Card key={plan.id} className="overflow-hidden transition-all hover:shadow-lg">
                <div className="bg-gradient-impulse-soft p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-gradient-impulse p-2">
                        <Package className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{plan.nombre}</h3>
                        <p className="text-2xl font-bold text-primary">${plan.precio.toLocaleString()}</p>
                      </div>
                    </div>
                    <Badge variant={plan.activo ? "default" : "secondary"}>{plan.activo ? "Activo" : "Inactivo"}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <p className="mb-4 text-sm text-muted-foreground">{plan.descripcion}</p>

                  <div className="mb-4">
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-sm font-semibold">Conceptos</h4>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelectedPlan(plan.id)
                          setConceptoDialogOpen(true)
                        }}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {planConceptos.length === 0 ? (
                        <p className="text-xs text-muted-foreground">No hay conceptos asociados</p>
                      ) : (
                        planConceptos.map((concepto) => (
                          <div
                            key={concepto.id}
                            className="flex items-center justify-between rounded-lg bg-muted p-2 text-sm"
                          >
                            <span>{concepto.nombre}</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0"
                              onClick={() => deleteConcepto(concepto.id)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Edit className="mr-2 h-3 w-3" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                      onClick={() => deletePlan(plan.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {planes.length === 0 && (
          <Card className="p-12">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="rounded-full bg-muted p-4">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No hay planes creados</h3>
              <p className="mt-2 text-sm text-muted-foreground">Comienza creando tu primer plan de marketing</p>
              <Button onClick={() => setPlanDialogOpen(true)} className="mt-4 bg-gradient-impulse">
                <Plus className="mr-2 h-4 w-4" />
                Crear Plan
              </Button>
            </div>
          </Card>
        )}
      </div>

      <PlanDialog open={planDialogOpen} onOpenChange={setPlanDialogOpen} />
      <ConceptoDialog open={conceptoDialogOpen} onOpenChange={setConceptoDialogOpen} planId={selectedPlan} />
    </DashboardLayout>
  )
}
