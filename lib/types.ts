export interface Plan {
  id: string
  nombre: string
  descripcion: string
  precio: number
  conceptos: string[] // IDs de conceptos asociados
  activo: boolean
  fechaCreacion: Date
}

export interface Concepto {
  id: string
  nombre: string
  descripcion: string
  planId: string
  activo: boolean
}

export interface Cliente {
  id: string
  empresa: string
  representante: string
  contactos: Contacto[]
  rubro: string
  fechaAlta: Date
  planId: string
  recibeReporte: boolean
  activo: boolean
}

export interface Contacto {
  id: string
  nombre: string
  email: string
  telefono?: string
  cargo?: string
}

export interface Tarea {
  id: string
  clienteId: string
  titulo: string
  descripcion?: string
  estado: "pendiente" | "en_progreso" | "completada"
  fechaCreacion: Date
  fechaVencimiento?: Date
  fechaCompletada?: Date
}

export interface Cuota {
  id: string
  clienteId: string
  conceptoId: string
  monto: number
  mes: number
  año: number
  fechaEmision: Date
  fechaVencimiento: Date
  estado: "pendiente" | "pagada" | "vencida"
}

export interface Pago {
  id: string
  cuotaId: string
  monto: number
  fechaPago: Date
  metodoPago: string
  comprobante?: string
}

export interface TipoGasto {
  id: string
  nombre: string
  descripcion?: string
  activo: boolean
}

export interface GastoEmpresa {
  id: string
  tipoGastoId: string
  concepto: string
  monto: number
  fecha: Date
  comprobante?: string
}

export interface Usuario {
  id: string
  nombre: string
  email: string
  rol: "admin" | "usuario"
  activo: boolean
  fechaCreacion: Date
}

export interface Modulo {
  id: string
  nombre: string
  ruta: string
  icono: string
  descripcion: string
}

export interface PermisoUsuario {
  id: string
  usuarioId: string
  moduloId: string
  acceso: boolean
}

export interface Alerta {
  id: string
  tipo: "pago" | "tarea" | "cuota" | "general"
  mensaje: string
  fechaCreacion: Date
  leida: boolean
  prioridad: "baja" | "media" | "alta"
  clienteId?: string
  link?: string
}

export interface Reporte {
  id: string
  clienteId: string
  mes: number
  año: number
  estado: "borrador" | "pendiente_aprobacion" | "aprobado" | "enviado"
  fechaGeneracion: Date
  fechaAprobacion?: Date
  fechaEnvio?: Date
  contenido: ReporteContenido
}

export interface ReporteContenido {
  tareasCompletadas: number
  tareasPendientes: number
  comparacionMesAnterior: {
    tareasCompletadas: number
    diferencia: number
    porcentaje: number
  }
}
