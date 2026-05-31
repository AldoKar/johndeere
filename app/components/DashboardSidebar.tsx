"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart2,
  Wrench,
  Settings,
  ShieldCheck,
  PlusCircle,
} from "lucide-react";

import AddDeviceDialog from "@/app/components/AddDeviceDialog";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const items = [
  {
    title: "Inicio",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Métricas",
    url: "/dashboard/metricas",
    icon: BarChart2,
  },
  {
    title: "Mantenimiento",
    url: "/dashboard/mantenimiento",
    icon: Wrench,
  },
  {
    title: "Configuración",
    url: "/dashboard/configuracion",
    icon: Settings,
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar
      variant="sidebar"
      className="bg-jd-black border-r border-jd-white/10 text-jd-white"
    >
      <SidebarHeader className="p-4 border-b border-jd-white/10">
        <Link
          href="/"
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded bg-jd-green flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-jd-white" />
          </div>
          <div>
            <h1 className="text-jd-white font-black tracking-widest uppercase text-sm">
              Z370r
            </h1>
            <p className="text-jd-yellow text-[10px] tracking-widest font-bold uppercase">
              Control Center
            </p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-jd-white/40 uppercase tracking-widest text-[10px] mb-2 mt-4 font-bold">
            Gestión Autónoma
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = pathname === item.url;

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`transition-colors hover:bg-jd-white/5 hover:text-jd-yellow ${
                        isActive
                          ? "bg-jd-white/10 text-jd-yellow font-bold"
                          : "text-jd-white/80"
                      }`}
                    >
                      <Link
                        href={item.url}
                        className="flex items-center gap-3 py-5"
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="text-sm tracking-wide">
                          {item.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-jd-white/40 uppercase tracking-widest text-[10px] mb-2 mt-6 font-bold">
            Dispositivos
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <AddDeviceDialog
                  trigger={
                    <SidebarMenuButton className="transition-colors hover:bg-jd-white/5 hover:text-jd-yellow text-jd-white/80">
                      <PlusCircle className="w-5 h-5" />
                      <span className="text-sm tracking-wide">
                        Agregar dispositivo
                      </span>
                    </SidebarMenuButton>
                  }
                />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
