"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Unlock, Save, AlertTriangle, CheckCircle2, UserCog } from "lucide-react"
import { useAppStore } from "@/lib/store"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function SeguridadPage() {
  const [selectedUsuario, setSelectedUsuario] = useState<string>("")
  const [permisos, setPermisos] = useState<{ [moduloId: string]: boolean }>({})
  const [hasChanges, setHasChanges] = useState(false)

  const { usuarios, modulos, permisosUsuario, addPermiso, updatePermiso, getPermisosByUsuario } = useAppStore()

  // Cuando se selecciona un usuario, cargar sus permisos
  const handleSelectUsuario = (usuarioId: string) => {
    setSelectedUsuario(usuarioId)
    const permisosUsuarioActual = getPermisosByUsuario(usuarioId)

    const permisosMap: { [moduloId: string]: boolean } = {}
    modulos.forEach((modulo) => {
      const permiso = permisosUsuarioActual.find((p) => p.moduloId === modulo.id)
      permisosMap[modulo.id] = permiso ? permiso.acceso : false
    })

    setPermisos(permisosMap)
    setHasChanges(false)
  }

  const handleTogglePermiso = (moduloId: string) => {
    setPermisos((prev) => ({
      ...prev,
      [moduloId]: !prev[moduloId],
    }))
    setHasChanges(true)
  }

  const handleSelectAll = () => {
    const allSelected = modulos.every((m) => permisos[m.id])
    const newPermisos: { [moduloId: string]: boolean } = {}
    modulos.forEach((modulo) => {
      newPermisos[modulo.id] = !allSelected
    })
    setPermisos(newPermisos)
    setHasChanges(true)
  }

  const handleGuardar = () => {
    if (!selectedUsuario) {
      toast.error("Debes seleccionar un usuario")
      return
    }

    const permisosUsuarioActual = getPermisosByUsuario(selectedUsuario)

    modulos.forEach((modulo) => {
      const permisoExistente = permisosUsuarioActual.find((p) => p.moduloId === modulo.id)
      const tieneAcceso = permisos[modulo.id] || false

      if (permisoExistente) {
        // Actualizar permiso existente
        updatePermiso(permisoExistente.id, { acceso: tieneAcceso })
      } else {
        // Crear nuevo permiso
        const nuevoPermiso = {
          id: Math.random().toString(36).substr(2, 9),
          usuarioId: selectedUsuario,
          moduloId: modulo.id,
          acceso: tieneAcceso,
        }
        addPermiso(nuevoPermiso)
      }
    })

    toast.success("Permisos guardados exitosamente")
    setHasChanges(false)
  }

  const usuario = usuarios.find((u) => u.id === selectedUsuario)
  const modulosConAcceso = Object.values(permisos).filter(Boolean).length
  const totalModulos = modulos.length
  const porcentajeAcceso = totalModulos > 0 ? (modulosConAcceso / totalModulos) * 100 : 0

  // Agrupar módulos por sección
  const modulosPorSeccion = useMemo(() => {
    const secciones: { [key: string]: typeof modulos } = {
      Principal: [],
      Gestión: [],
      Finanzas: [],
      Reportes: [],
      Administración: [],
    }

    modulos.forEach((modulo) => {
      if (modulo.ruta === "/") {
        secciones.Principal.push(modulo)
      } else if (["/clientes", "/planes", "/tareas"].includes(modulo.ruta)) {
        secciones.Gestión.push(modulo)
      } else if (["/facturacion", "/cuenta-corriente", "/gastos", "/finanzas"].includes(modulo.ruta)) {
        secciones.Finanzas.push(modulo)
      } else if (modulo.ruta === "/reportes") {
        secciones.Reportes.push(modulo)
      } else if (["/usuarios", "/seguridad"].includes(modulo.ruta)) {
        secciones.Administración.push(modulo)
      }
    })

    return secciones
  }, [modulos])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Seguridad por Usuario</h1>
            <p className="text-muted-foreground">Gestiona los permisos de acceso a cada módulo del sistema</p>
          </div>
          {hasChanges && (
            <Button onClick={handleGuardar} className="bg-gradient-impulse hover:opacity-90">
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </Button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Módulos</CardTitle>
              <Shield className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalModulos}</div>
              <p className="text-xs text-muted-foreground">Módulos del sistema</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Acceso Permitido</CardTitle>
              <Unlock className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{modulosConAcceso}</div>
              <p className="text-xs text-muted-foreground">
                {porcentajeAcceso.toFixed(0)}% del total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Acceso Denegado</CardTitle>
              <Lock className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalModulos - modulosConAcceso}</div>
              <p className="text-xs text-muted-foreground">
                {(100 - porcentajeAcceso).toFixed(0)}% del total
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-2">
          <CardHeader className="bg-gradient-impulse-soft">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gradient-impulse p-2">
                  <UserCog className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle>Seleccionar Usuario</CardTitle>
                  <p className="text-sm text-muted-foreground">Elige el usuario para configurar sus permisos</p>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="usuario" className="text-base font-semibold">
                  Usuario
                </Label>
                <Select value={selectedUsuario} onValueChange={handleSelectUsuario}>
                  <SelectTrigger id="usuario" className="h-12">
                    <SelectValue placeholder="Selecciona un usuario" />
                  </SelectTrigger>
                  <SelectContent>
                    {usuarios.map((usuario) => (
                      <SelectItem key={usuario.id} value={usuario.id}>
                        <div className="flex items-center gap-3 py-1">
                          <div className="flex flex-col">
                            <span className="font-medium">{usuario.nombre}</span>
                            <span className="text-xs text-muted-foreground">{usuario.email}</span>
                          </div>
                          <Badge
                            variant={usuario.rol === "admin" ? "default" : "secondary"}
                            className={usuario.rol === "admin" ? "bg-gradient-impulse ml-auto" : "ml-auto"}
                          >
                            {usuario.rol === "admin" ? "Admin" : "Usuario"}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {usuario && (
                <div className="rounded-lg bg-muted p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{usuario.nombre}</p>
                      <p className="text-sm text-muted-foreground">{usuario.email}</p>
                    </div>
                    <Badge variant={usuario.activo ? "default" : "secondary"}>
                      {usuario.activo ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {selectedUsuario && (
          <>
            {usuario?.rol === "admin" && (
              <Card className="border-orange-200 bg-orange-50/50">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-orange-900">Usuario Administrador</p>
                      <p className="text-sm text-orange-800">
                        Los usuarios con rol de administrador tienen acceso completo a todos los módulos del
                        sistema por defecto. Los cambios aquí solo aplican si el usuario es cambiado a rol "Usuario".
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Permisos de Acceso</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Configura a qué módulos puede acceder el usuario
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleSelectAll}>
                    {modulos.every((m) => permisos[m.id]) ? "Desmarcar" : "Marcar"} Todos
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-6">
                    {Object.entries(modulosPorSeccion).map(([seccion, modulosSeccion]) => {
                      if (modulosSeccion.length === 0) return null

                      return (
                        <div key={seccion} className="space-y-3">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
                              {seccion}
                            </h3>
                            <Separator className="flex-1" />
                          </div>

                          <div className="grid gap-3">
                            {modulosSeccion.map((modulo) => {
                              const tieneAcceso = permisos[modulo.id] || false

                              return (
                                <div
                                  key={modulo.id}
                                  className={`flex items-start space-x-3 rounded-lg border p-4 transition-all cursor-pointer hover:bg-accent ${
                                    tieneAcceso ? "bg-gradient-impulse-soft border-primary" : ""
                                  }`}
                                  onClick={() => handleTogglePermiso(modulo.id)}
                                >
                                  <Checkbox
                                    id={`modulo-${modulo.id}`}
                                    checked={tieneAcceso}
                                    onCheckedChange={() => handleTogglePermiso(modulo.id)}
                                    onClick={(e) => e.stopPropagation()}
                                  />
                                  <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                      <label
                                        htmlFor={`modulo-${modulo.id}`}
                                        className="text-base font-medium leading-none cursor-pointer"
                                      >
                                        {modulo.nombre}
                                      </label>
                                      {tieneAcceso ? (
                                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                                      ) : (
                                        <Lock className="h-5 w-5 text-gray-400" />
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{modulo.descripcion}</p>
                                    <div className="flex items-center gap-2 pt-1">
                                      <Badge variant="outline" className="text-xs">
                                        {modulo.ruta}
                                      </Badge>
                                      <Badge variant={tieneAcceso ? "default" : "secondary"} className="text-xs">
                                        {tieneAcceso ? "Permitido" : "Denegado"}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {hasChanges && (
              <Card className="border-green-200 bg-green-50/50">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-semibold text-green-900">Cambios Pendientes</p>
                        <p className="text-sm text-green-800">
                          Hay cambios sin guardar. Haz clic en "Guardar Cambios" para aplicarlos.
                        </p>
                      </div>
                    </div>
                    <Button onClick={handleGuardar} className="bg-green-600 hover:bg-green-700">
                      <Save className="mr-2 h-4 w-4" />
                      Guardar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}

        {!selectedUsuario && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="rounded-full bg-gradient-impulse-soft p-6 mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Selecciona un Usuario</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Selecciona un usuario de la lista superior para configurar sus permisos de acceso a los módulos
                del sistema.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
