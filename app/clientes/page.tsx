"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, Users } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { ClienteDialog } from "@/components/cliente-dialog"
import { ClienteCard } from "@/components/cliente-card"

export default function ClientesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const clientes = useAppStore((state) => state.clientes)

  const filteredClientes = clientes.filter(
    (cliente) =>
      cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.representante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cliente.rubro.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Clientes</h1>
            <p className="text-muted-foreground">Gestiona todos los clientes de IMPULSE</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="bg-gradient-impulse hover:opacity-90">
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Cliente
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por empresa, representante o rubro..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 pl-12 text-base"
          />
        </div>

        {filteredClientes.length === 0 ? (
          <Card className="p-12">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="rounded-full bg-gradient-impulse-soft p-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">
                {searchTerm ? "No se encontraron clientes" : "No hay clientes registrados"}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {searchTerm ? "Intenta con otros términos de búsqueda" : "Comienza agregando tu primer cliente"}
              </p>
              {!searchTerm && (
                <Button onClick={() => setDialogOpen(true)} className="mt-4 bg-gradient-impulse">
                  <Plus className="mr-2 h-4 w-4" />
                  Agregar Cliente
                </Button>
              )}
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredClientes.map((cliente) => (
              <ClienteCard key={cliente.id} cliente={cliente} />
            ))}
          </div>
        )}

        <ClienteDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      </div>
    </DashboardLayout>
  )
}
