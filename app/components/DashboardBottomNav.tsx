"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BarChart2, Wrench, Settings, PlusCircle } from "lucide-react";

import AddDeviceDialog from "@/app/components/AddDeviceDialog";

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

export default function DashboardBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-black border-t border-white/10 z-50 pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-4">
        {items.map((item) => {
          const isActive = pathname === item.url;
          return (
            <Link
              key={item.title}
              href={item.url}
              className={`flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all duration-300 ${
                isActive ? "text-jd-green" : "text-white/50 hover:text-white/80"
              }`}
            >
              <item.icon className="w-7 h-7" strokeWidth={isActive ? 2.5 : 2} />
            </Link>
          );
        })}

        <AddDeviceDialog
          trigger={
            <button
              type="button"
              className="flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all duration-300 text-jd-yellow hover:text-jd-yellow/80"
            >
              <PlusCircle className="w-7 h-7" strokeWidth={2.5} />
            </button>
          }
        />
      </div>
    </nav>
  );
}
