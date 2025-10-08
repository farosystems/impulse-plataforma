"use client"
import {
  LayoutDashboard,
  Users,
  CheckSquare,
  BarChart3,
  Package,
  FileText,
  CreditCard,
  TrendingDown,
  DollarSign,
  UserCog,
  Shield,
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const menuSections = [
  {
    label: "Principal",
    items: [
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        href: "/",
      },
    ],
  },
  {
    label: "Gestión",
    items: [
      {
        title: "Clientes",
        icon: Users,
        href: "/clientes",
      },
      {
        title: "Planes",
        icon: Package,
        href: "/planes",
      },
      {
        title: "Tareas",
        icon: CheckSquare,
        href: "/tareas",
      },
    ],
  },
  {
    label: "Finanzas",
    items: [
      {
        title: "Facturación",
        icon: FileText,
        href: "/facturacion",
      },
      {
        title: "Cuenta Corriente",
        icon: CreditCard,
        href: "/cuenta-corriente",
      },
      {
        title: "Gastos",
        icon: TrendingDown,
        href: "/gastos",
      },
      {
        title: "Análisis Financiero",
        icon: DollarSign,
        href: "/finanzas",
      },
    ],
  },
  {
    label: "Reportes",
    items: [
      {
        title: "Reportes",
        icon: BarChart3,
        href: "/reportes",
      },
    ],
  },
  {
    label: "Administración",
    items: [
      {
        title: "Usuarios",
        icon: UserCog,
        href: "/usuarios",
      },
      {
        title: "Seguridad",
        icon: Shield,
        href: "/seguridad",
      },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-impulse shadow-lg">
            <span className="text-xl font-bold text-white">I</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gradient-impulse">IMPULSE</span>
            <span className="text-xs text-muted-foreground">Sistema de Gestión</span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {menuSections.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel className="px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1 px-2">
                {section.items.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={cn(
                          "group relative transition-all",
                          isActive && "bg-gradient-impulse-soft text-foreground shadow-sm",
                        )}
                      >
                        <Link href={item.href}>
                          <item.icon className={cn("h-4 w-4", isActive && "text-primary")} />
                          <span className={cn("font-medium", isActive && "text-foreground")}>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-gradient-impulse-soft p-3">
          <p className="text-xs font-medium text-foreground">Sistema v1.0</p>
          <p className="text-xs text-muted-foreground">IMPULSE Marketing</p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
