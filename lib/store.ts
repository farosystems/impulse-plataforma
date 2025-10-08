"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type {
  Cliente,
  Tarea,
  Alerta,
  Reporte,
  Plan,
  Concepto,
  Cuota,
  Pago,
  TipoGasto,
  GastoEmpresa,
  Usuario,
  Modulo,
  PermisoUsuario,
} from "./types"

interface AppState {
  clientes: Cliente[]
  tareas: Tarea[]
  alertas: Alerta[]
  reportes: Reporte[]
  planes: Plan[]
  conceptos: Concepto[]
  cuotas: Cuota[]
  pagos: Pago[]
  tiposGasto: TipoGasto[]
  gastosEmpresa: GastoEmpresa[]
  usuarios: Usuario[]
  modulos: Modulo[]
  permisosUsuario: PermisoUsuario[]
  currentUser: Usuario | null

  // Cliente actions
  addCliente: (cliente: Cliente) => void
  updateCliente: (id: string, cliente: Partial<Cliente>) => void
  deleteCliente: (id: string) => void
  getCliente: (id: string) => Cliente | undefined

  // Tarea actions
  addTarea: (tarea: Tarea) => void
  updateTarea: (id: string, tarea: Partial<Tarea>) => void
  deleteTarea: (id: string) => void
  getTareasByCliente: (clienteId: string) => Tarea[]

  // Plan actions
  addPlan: (plan: Plan) => void
  updatePlan: (id: string, plan: Partial<Plan>) => void
  deletePlan: (id: string) => void

  // Concepto actions
  addConcepto: (concepto: Concepto) => void
  updateConcepto: (id: string, concepto: Partial<Concepto>) => void
  deleteConcepto: (id: string) => void
  getConceptosByPlan: (planId: string) => Concepto[]

  // Cuota actions
  addCuota: (cuota: Cuota) => void
  updateCuota: (id: string, cuota: Partial<Cuota>) => void
  getCuotasByCliente: (clienteId: string) => Cuota[]

  // Pago actions
  addPago: (pago: Pago) => void
  getPagosByCuota: (cuotaId: string) => Pago[]

  // Gasto actions
  addTipoGasto: (tipo: TipoGasto) => void
  updateTipoGasto: (id: string, tipo: Partial<TipoGasto>) => void
  addGastoEmpresa: (gasto: GastoEmpresa) => void
  updateGastoEmpresa: (id: string, gasto: Partial<GastoEmpresa>) => void

  // Usuario actions
  addUsuario: (usuario: Usuario) => void
  updateUsuario: (id: string, usuario: Partial<Usuario>) => void
  setCurrentUser: (usuario: Usuario | null) => void

  // Modulo actions
  addModulo: (modulo: Modulo) => void
  updateModulo: (id: string, modulo: Partial<Modulo>) => void

  // Permiso actions
  addPermiso: (permiso: PermisoUsuario) => void
  updatePermiso: (id: string, permiso: Partial<PermisoUsuario>) => void
  getPermisosByUsuario: (usuarioId: string) => PermisoUsuario[]

  // Alerta actions
  addAlerta: (alerta: Alerta) => void
  markAlertaAsRead: (id: string) => void
  deleteAlerta: (id: string) => void

  // Reporte actions
  addReporte: (reporte: Reporte) => void
  updateReporte: (id: string, reporte: Partial<Reporte>) => void
  getReportesByCliente: (clienteId: string) => Reporte[]
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      clientes: [],
      tareas: [],
      alertas: [],
      reportes: [],
      planes: [],
      conceptos: [],
      cuotas: [],
      pagos: [],
      tiposGasto: [],
      gastosEmpresa: [],
      usuarios: [],
      modulos: [],
      permisosUsuario: [],
      currentUser: null,

      // Cliente actions
      addCliente: (cliente) => set((state) => ({ clientes: [...state.clientes, cliente] })),
      updateCliente: (id, clienteData) =>
        set((state) => ({
          clientes: state.clientes.map((c) => (c.id === id ? { ...c, ...clienteData } : c)),
        })),
      deleteCliente: (id) =>
        set((state) => ({
          clientes: state.clientes.filter((c) => c.id !== id),
        })),
      getCliente: (id) => get().clientes.find((c) => c.id === id),

      // Tarea actions
      addTarea: (tarea) => set((state) => ({ tareas: [...state.tareas, tarea] })),
      updateTarea: (id, tareaData) =>
        set((state) => ({
          tareas: state.tareas.map((t) => (t.id === id ? { ...t, ...tareaData } : t)),
        })),
      deleteTarea: (id) => set((state) => ({ tareas: state.tareas.filter((t) => t.id !== id) })),
      getTareasByCliente: (clienteId) => get().tareas.filter((t) => t.clienteId === clienteId),

      // Plan actions
      addPlan: (plan) =>
        set((state) => {
          if (state.planes.find((p) => p.id === plan.id)) {
            return state
          }
          return { planes: [...state.planes, plan] }
        }),
      updatePlan: (id, planData) =>
        set((state) => ({
          planes: state.planes.map((p) => (p.id === id ? { ...p, ...planData } : p)),
        })),
      deletePlan: (id) => set((state) => ({ planes: state.planes.filter((p) => p.id !== id) })),

      // Concepto actions
      addConcepto: (concepto) =>
        set((state) => {
          // Evitar duplicados
          if (state.conceptos.find((c) => c.id === concepto.id)) {
            return state
          }
          return { conceptos: [...state.conceptos, concepto] }
        }),
      updateConcepto: (id, conceptoData) =>
        set((state) => ({
          conceptos: state.conceptos.map((c) => (c.id === id ? { ...c, ...conceptoData } : c)),
        })),
      deleteConcepto: (id) => set((state) => ({ conceptos: state.conceptos.filter((c) => c.id !== id) })),
      getConceptosByPlan: (planId) => get().conceptos.filter((c) => c.planId === planId),

      // Cuota actions
      addCuota: (cuota) => set((state) => ({ cuotas: [...state.cuotas, cuota] })),
      updateCuota: (id, cuotaData) =>
        set((state) => ({
          cuotas: state.cuotas.map((c) => (c.id === id ? { ...c, ...cuotaData } : c)),
        })),
      getCuotasByCliente: (clienteId) => get().cuotas.filter((c) => c.clienteId === clienteId),

      // Pago actions
      addPago: (pago) => set((state) => ({ pagos: [...state.pagos, pago] })),
      getPagosByCuota: (cuotaId) => get().pagos.filter((p) => p.cuotaId === cuotaId),

      // Gasto actions
      addTipoGasto: (tipo) =>
        set((state) => {
          if (state.tiposGasto.find((t) => t.id === tipo.id)) {
            return state
          }
          return { tiposGasto: [...state.tiposGasto, tipo] }
        }),
      updateTipoGasto: (id, tipoData) =>
        set((state) => ({
          tiposGasto: state.tiposGasto.map((t) => (t.id === id ? { ...t, ...tipoData } : t)),
        })),
      addGastoEmpresa: (gasto) => set((state) => ({ gastosEmpresa: [...state.gastosEmpresa, gasto] })),
      updateGastoEmpresa: (id, gastoData) =>
        set((state) => ({
          gastosEmpresa: state.gastosEmpresa.map((g) => (g.id === id ? { ...g, ...gastoData } : g)),
        })),

      // Usuario actions
      addUsuario: (usuario) => set((state) => ({ usuarios: [...state.usuarios, usuario] })),
      updateUsuario: (id, usuarioData) =>
        set((state) => ({
          usuarios: state.usuarios.map((u) => (u.id === id ? { ...u, ...usuarioData } : u)),
        })),
      setCurrentUser: (usuario) => set({ currentUser: usuario }),

      // Modulo actions
      addModulo: (modulo) =>
        set((state) => {
          if (state.modulos.find((m) => m.id === modulo.id)) {
            return state
          }
          return { modulos: [...state.modulos, modulo] }
        }),
      updateModulo: (id, moduloData) =>
        set((state) => ({
          modulos: state.modulos.map((m) => (m.id === id ? { ...m, ...moduloData } : m)),
        })),

      // Permiso actions
      addPermiso: (permiso) => set((state) => ({ permisosUsuario: [...state.permisosUsuario, permiso] })),
      updatePermiso: (id, permisoData) =>
        set((state) => ({
          permisosUsuario: state.permisosUsuario.map((p) => (p.id === id ? { ...p, ...permisoData } : p)),
        })),
      getPermisosByUsuario: (usuarioId) => get().permisosUsuario.filter((p) => p.usuarioId === usuarioId),

      // Alerta actions
      addAlerta: (alerta) => set((state) => ({ alertas: [...state.alertas, alerta] })),
      markAlertaAsRead: (id) =>
        set((state) => ({
          alertas: state.alertas.map((a) => (a.id === id ? { ...a, leida: true } : a)),
        })),
      deleteAlerta: (id) => set((state) => ({ alertas: state.alertas.filter((a) => a.id !== id) })),

      // Reporte actions
      addReporte: (reporte) => set((state) => ({ reportes: [...state.reportes, reporte] })),
      updateReporte: (id, reporteData) =>
        set((state) => ({
          reportes: state.reportes.map((r) => (r.id === id ? { ...r, ...reporteData } : r)),
        })),
      getReportesByCliente: (clienteId) => get().reportes.filter((r) => r.clienteId === clienteId),
    }),
    {
      name: "impulse-storage",
    },
  ),
)
