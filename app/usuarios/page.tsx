"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, UserCog, Users, Shield, Trash2, Edit, Sparkles } from "lucide-react"
import { useAppStore } from "@/lib/store"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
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

export default function UsuariosPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editingUserId, setEditingUserId] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [userToDelete, setUserToDelete] = useState<string | null>(null)

  const [nombre, setNombre] = useState("")
  const [email, setEmail] = useState("")
  const [rol, setRol] = useState<"admin" | "usuario">("usuario")

  const { usuarios, addUsuario, updateUsuario } = useAppStore()

  const filteredUsuarios = usuarios.filter(
    (usuario) =>
      usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      usuario.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = () => {
    if (!nombre || !email) {
      toast.error("Por favor completa todos los campos")
      return
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.error("Por favor ingresa un email válido")
      return
    }

    if (editMode && editingUserId) {
      updateUsuario(editingUserId, {
        nombre,
        email,
        rol,
      })
      toast.success("Usuario actualizado exitosamente")
    } else {
      // Verificar que no exista el email
      if (usuarios.some((u) => u.email === email)) {
        toast.error("Ya existe un usuario con ese email")
        return
      }

      const newUsuario = {
        id: Math.random().toString(36).substr(2, 9),
        nombre,
        email,
        rol,
        activo: true,
        fechaCreacion: new Date(),
      }
      addUsuario(newUsuario)
      toast.success("Usuario creado exitosamente")
    }

    resetForm()
    setDialogOpen(false)
  }

  const handleEdit = (userId: string) => {
    const usuario = usuarios.find((u) => u.id === userId)
    if (usuario) {
      setNombre(usuario.nombre)
      setEmail(usuario.email)
      setRol(usuario.rol)
      setEditingUserId(userId)
      setEditMode(true)
      setDialogOpen(true)
    }
  }

  const handleToggleEstado = (userId: string) => {
    const usuario = usuarios.find((u) => u.id === userId)
    if (usuario) {
      updateUsuario(userId, { activo: !usuario.activo })
      toast.success(`Usuario ${!usuario.activo ? "activado" : "desactivado"}`)
    }
  }

  const confirmDelete = (userId: string) => {
    setUserToDelete(userId)
    setDeleteDialogOpen(true)
  }

  const resetForm = () => {
    setNombre("")
    setEmail("")
    setRol("usuario")
    setEditMode(false)
    setEditingUserId(null)
  }

  const usuariosActivos = usuarios.filter((u) => u.activo).length
  const usuariosAdmin = usuarios.filter((u) => u.rol === "admin").length

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Usuarios</h1>
            <p className="text-muted-foreground">Gestión de usuarios del sistema</p>
          </div>
          <Button
            onClick={() => {
              resetForm()
              setDialogOpen(true)
            }}
            className="bg-gradient-impulse hover:opacity-90"
          >
            <Plus className="mr-2 h-4 w-4" />
            Nuevo Usuario
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usuarios.length}</div>
              <p className="text-xs text-muted-foreground">Usuarios registrados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
              <UserCog className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usuariosActivos}</div>
              <p className="text-xs text-muted-foreground">
                {usuarios.length > 0 ? ((usuariosActivos / usuarios.length) * 100).toFixed(0) : 0}% del total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Administradores</CardTitle>
              <Shield className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{usuariosAdmin}</div>
              <p className="text-xs text-muted-foreground">Con permisos de administrador</p>
            </CardContent>
          </Card>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-12 pl-12 text-base"
          />
        </div>

        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Fecha Creación</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsuarios.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8">
                    <div className="flex flex-col items-center justify-center text-center">
                      <Users className="h-12 w-12 text-muted-foreground mb-2" />
                      <p className="text-muted-foreground">No hay usuarios registrados</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsuarios.map((usuario) => (
                  <TableRow key={usuario.id}>
                    <TableCell className="font-medium">{usuario.nombre}</TableCell>
                    <TableCell>{usuario.email}</TableCell>
                    <TableCell>
                      <Badge
                        variant={usuario.rol === "admin" ? "default" : "secondary"}
                        className={usuario.rol === "admin" ? "bg-gradient-impulse" : ""}
                      >
                        {usuario.rol === "admin" ? "Administrador" : "Usuario"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={usuario.activo ? "default" : "secondary"}>
                        {usuario.activo ? "Activo" : "Inactivo"}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(usuario.fechaCreacion).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(usuario.id)}
                          title="Editar usuario"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleEstado(usuario.id)}
                          title={usuario.activo ? "Desactivar usuario" : "Activar usuario"}
                        >
                          <UserCog className={`h-4 w-4 ${usuario.activo ? "text-green-600" : "text-gray-400"}`} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>

        {/* Dialog Crear/Editar Usuario */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gradient-impulse p-2.5">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <DialogTitle className="text-2xl">
                    {editMode ? "Editar Usuario" : "Nuevo Usuario"}
                  </DialogTitle>
                  <DialogDescription>
                    {editMode ? "Modifica los datos del usuario" : "Crea un nuevo usuario del sistema"}
                  </DialogDescription>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-5 py-4">
              <div className="space-y-2">
                <Label htmlFor="nombre" className="text-base font-semibold">
                  Nombre Completo
                </Label>
                <Input
                  id="nombre"
                  placeholder="Ej: Juan Pérez"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-base font-semibold">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="usuario@impulse.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                  disabled={editMode}
                />
                {editMode && (
                  <p className="text-xs text-muted-foreground">El email no se puede modificar</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="rol" className="text-base font-semibold">
                  Rol
                </Label>
                <Select value={rol} onValueChange={(value: "admin" | "usuario") => setRol(value)}>
                  <SelectTrigger id="rol" className="h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usuario">
                      <div className="flex items-center gap-2">
                        <UserCog className="h-4 w-4" />
                        <span>Usuario</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="admin">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4" />
                        <span>Administrador</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Los administradores tienen acceso completo al sistema
                </p>
              </div>

              {nombre && email && (
                <div className="rounded-lg bg-gradient-impulse-soft p-4 space-y-2 border border-primary/20">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">Vista Previa</span>
                  </div>
                  <div className="space-y-1.5 pl-6">
                    <p className="text-sm">
                      <span className="text-muted-foreground">Nombre:</span>{" "}
                      <span className="font-medium">{nombre}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Email:</span>{" "}
                      <span className="font-medium">{email}</span>
                    </p>
                    <p className="text-sm">
                      <span className="text-muted-foreground">Rol:</span>{" "}
                      <span className="font-medium">{rol === "admin" ? "Administrador" : "Usuario"}</span>
                    </p>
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
                onClick={handleSubmit}
                className="bg-gradient-impulse hover:opacity-90"
                disabled={!nombre || !email}
              >
                <Sparkles className="mr-2 h-4 w-4" />
                {editMode ? "Actualizar" : "Crear Usuario"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
