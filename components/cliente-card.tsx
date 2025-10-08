"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { User, MoreVertical, Pencil, Trash2, Mail, Package } from "lucide-react"
import type { Cliente } from "@/lib/types"
import { useAppStore } from "@/lib/store"
import { ClienteDialog } from "./cliente-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import Link from "next/link"

interface ClienteCardProps {
  cliente: Cliente
}

export function ClienteCard({ cliente }: ClienteCardProps) {
  const deleteCliente = useAppStore((state) => state.deleteCliente)
  const planes = useAppStore((state) => state.planes)
  const tareas = useAppStore((state) => state.tareas)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const plan = planes.find((p) => p.id === cliente.planId)
  const clienteTareas = tareas.filter((t) => t.clienteId === cliente.id)

  const handleDelete = () => {
    deleteCliente(cliente.id)
    setDeleteDialogOpen(false)
  }

  return (
    <>
      <Card className="group relative overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/10">
        <div className="absolute right-0 top-0 h-full w-1 bg-gradient-impulse" />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{cliente.empresa}</CardTitle>
              <Badge variant="secondary" className="mt-2">
                {cliente.rubro}
              </Badge>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setEditDialogOpen(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href={`/tareas?cliente=${cliente.id}`}>
                    <Package className="mr-2 h-4 w-4" />
                    Ver Tareas
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDeleteDialogOpen(true)} className="text-destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span>{cliente.representante}</span>
          </div>

          {plan && (
            <div className="flex items-center gap-2 text-sm">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span>{plan.nombre}</span>
              <Badge variant="outline" className="ml-auto">
                ${plan.precio.toLocaleString()}
              </Badge>
            </div>
          )}

          {cliente.contactos.length > 0 && (
            <div className="space-y-1 border-t pt-3">
              <p className="text-xs font-medium text-muted-foreground">Contactos</p>
              {cliente.contactos.slice(0, 2).map((contacto) => (
                <div key={contacto.id} className="flex items-center gap-2 text-xs">
                  <Mail className="h-3 w-3 text-muted-foreground" />
                  <span className="truncate">{contacto.email}</span>
                </div>
              ))}
              {cliente.contactos.length > 2 && (
                <p className="text-xs text-muted-foreground">+{cliente.contactos.length - 2} más</p>
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t pt-3">
            <Badge variant={cliente.recibeReporte ? "default" : "secondary"} className="text-xs">
              {cliente.recibeReporte ? "Recibe reportes" : "Sin reportes"}
            </Badge>
            <span className="text-xs text-muted-foreground">{clienteTareas.length} tareas</span>
          </div>
        </CardContent>
      </Card>

      <ClienteDialog open={editDialogOpen} onOpenChange={setEditDialogOpen} cliente={cliente} />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará permanentemente el cliente {cliente.empresa} y todas sus tareas y reportes
              asociados.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
