"use client"

import { useEffect } from "react"
import { useAppStore } from "@/lib/store"
import { toast } from "sonner"
import { AlertCircle, Info, XCircle } from "lucide-react"

export function ToastNotification() {
  const alertas = useAppStore((state) => state.alertas)
  const markAlertaAsRead = useAppStore((state) => state.markAlertaAsRead)

  useEffect(() => {
    const alertasNoLeidas = alertas.filter((a) => !a.leida)

    alertasNoLeidas.forEach((alerta) => {
      const icon =
        alerta.prioridad === "alta" ? (
          <XCircle key="alta-icon" className="h-5 w-5" />
        ) : alerta.prioridad === "media" ? (
          <AlertCircle key="media-icon" className="h-5 w-5" />
        ) : (
          <Info key="baja-icon" className="h-5 w-5" />
        )

      toast(alerta.mensaje, {
        icon,
        duration: 5000,
        action: alerta.link
          ? {
              label: "Ver",
              onClick: () => {
                window.location.href = alerta.link
              },
            }
          : undefined,
        onDismiss: () => markAlertaAsRead(alerta.id),
        onAutoClose: () => markAlertaAsRead(alerta.id),
      })
    })
  }, [alertas, markAlertaAsRead])

  return null
}
