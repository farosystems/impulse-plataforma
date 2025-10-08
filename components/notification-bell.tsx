"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAppStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { ScrollArea } from "@/components/ui/scroll-area"

export function NotificationBell() {
  const alertas = useAppStore((state) => state.alertas)
  const markAlertaAsRead = useAppStore((state) => state.markAlertaAsRead)
  const clientes = useAppStore((state) => state.clientes)
  const router = useRouter()

  const alertasNoLeidas = alertas.filter((a) => !a.leida).slice(0, 5)
  const totalNoLeidas = alertas.filter((a) => !a.leida).length

  const handleAlertaClick = (alertaId: string) => {
    markAlertaAsRead(alertaId)
    router.push("/alertas")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="relative h-9 w-9 p-0">
          <Bell className="h-5 w-5" />
          {totalNoLeidas > 0 && (
            <Badge
              variant="destructive"
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full p-0 text-xs"
            >
              {totalNoLeidas > 9 ? "9+" : totalNoLeidas}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notificaciones</span>
          {totalNoLeidas > 0 && (
            <Badge variant="secondary" className="ml-2">
              {totalNoLeidas} nuevas
            </Badge>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {alertasNoLeidas.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">No hay notificaciones nuevas</div>
        ) : (
          <ScrollArea className="h-[300px]">
            {alertasNoLeidas.map((alerta) => {
              const cliente = clientes.find((c) => c.id === alerta.clienteId)
              return (
                <DropdownMenuItem
                  key={alerta.id}
                  className="cursor-pointer flex-col items-start gap-1 p-3"
                  onClick={() => handleAlertaClick(alerta.id)}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-medium">{alerta.mensaje}</span>
                    <Badge variant={alerta.prioridad === "alta" ? "destructive" : "secondary"} className="ml-2 text-xs">
                      {alerta.prioridad}
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">{cliente?.empresa}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(alerta.fechaCreacion).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </DropdownMenuItem>
              )
            })}
          </ScrollArea>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer justify-center" onClick={() => router.push("/alertas")}>
          Ver todas las alertas
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
