import type { Plan, Concepto, Modulo, Usuario, TipoGasto } from "./types"

export const seedPlanes: Plan[] = [
  {
    id: "plan-1",
    nombre: "Plan Básico",
    descripcion: "Gestión de redes sociales básica con 3 publicaciones semanales",
    precio: 15000,
    conceptos: [],
    activo: true,
    fechaCreacion: new Date(),
  },
  {
    id: "plan-2",
    nombre: "Plan Profesional",
    descripcion: "Gestión completa de redes + diseño gráfico + 5 publicaciones semanales",
    precio: 30000,
    conceptos: [],
    activo: true,
    fechaCreacion: new Date(),
  },
  {
    id: "plan-3",
    nombre: "Plan Premium",
    descripcion: "Todo incluido: redes, diseño, ads, email marketing + 10 publicaciones semanales",
    precio: 50000,
    conceptos: [],
    activo: true,
    fechaCreacion: new Date(),
  },
]

export const seedConceptos: Concepto[] = [
  {
    id: "concepto-1",
    nombre: "Gestión de Redes Sociales",
    descripcion: "Administración y publicación en redes sociales",
    planId: "plan-1",
    activo: true,
  },
  {
    id: "concepto-2",
    nombre: "Diseño Gráfico",
    descripcion: "Creación de contenido visual",
    planId: "plan-2",
    activo: true,
  },
  {
    id: "concepto-3",
    nombre: "Publicidad Digital",
    descripcion: "Gestión de campañas publicitarias",
    planId: "plan-3",
    activo: true,
  },
  {
    id: "concepto-4",
    nombre: "Email Marketing",
    descripcion: "Campañas de email marketing",
    planId: "plan-3",
    activo: true,
  },
]

export const seedModulos: Modulo[] = [
  {
    id: "mod-1",
    nombre: "Dashboard",
    ruta: "/",
    icono: "LayoutDashboard",
    descripcion: "Panel principal con estadísticas",
  },
  {
    id: "mod-2",
    nombre: "Clientes",
    ruta: "/clientes",
    icono: "Users",
    descripcion: "Gestión de clientes",
  },
  {
    id: "mod-3",
    nombre: "Planes",
    ruta: "/planes",
    icono: "Package",
    descripcion: "Administración de planes y conceptos",
  },
  {
    id: "mod-4",
    nombre: "Tareas",
    ruta: "/tareas",
    icono: "CheckSquare",
    descripcion: "Seguimiento de tareas",
  },
  {
    id: "mod-5",
    nombre: "Facturación",
    ruta: "/facturacion",
    icono: "FileText",
    descripcion: "Cuotas y pagos",
  },
  {
    id: "mod-6",
    nombre: "Cuenta Corriente",
    ruta: "/cuenta-corriente",
    icono: "CreditCard",
    descripcion: "Estado de cuenta de clientes",
  },
  {
    id: "mod-7",
    nombre: "Gastos",
    ruta: "/gastos",
    icono: "TrendingDown",
    descripcion: "Gastos de la empresa",
  },
  {
    id: "mod-8",
    nombre: "Finanzas",
    ruta: "/finanzas",
    icono: "DollarSign",
    descripcion: "Análisis financiero",
  },
  {
    id: "mod-9",
    nombre: "Reportes",
    ruta: "/reportes",
    icono: "BarChart3",
    descripcion: "Reportes para clientes",
  },
  {
    id: "mod-10",
    nombre: "Usuarios",
    ruta: "/usuarios",
    icono: "UserCog",
    descripcion: "Gestión de usuarios y permisos",
  },
]

export const seedTiposGasto: TipoGasto[] = [
  {
    id: "tipo-1",
    nombre: "Servicios",
    descripcion: "Servicios contratados (hosting, software, etc)",
    activo: true,
  },
  {
    id: "tipo-2",
    nombre: "Sueldos",
    descripcion: "Salarios del personal",
    activo: true,
  },
  {
    id: "tipo-3",
    nombre: "Marketing",
    descripcion: "Gastos de marketing y publicidad",
    activo: true,
  },
  {
    id: "tipo-4",
    nombre: "Oficina",
    descripcion: "Gastos de oficina y equipamiento",
    activo: true,
  },
  {
    id: "tipo-5",
    nombre: "Otros",
    descripcion: "Otros gastos varios",
    activo: true,
  },
]

export const seedUsuarioAdmin: Usuario = {
  id: "user-admin",
  nombre: "Administrador",
  email: "admin@impulse.com",
  rol: "admin",
  activo: true,
  fechaCreacion: new Date(),
}
