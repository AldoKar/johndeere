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

export default function DashboardNavbar() {
  const pathname = usePathname();

  return (
    <nav className="w-full bg-jd-black text-jd-white sticky top-0 z-50 border-b-4 border-jd-green shadow-xl">
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded bg-jd-green flex items-center justify-center shadow-[0_0_15px_rgba(54,124,43,0.5)]">
            <ShieldCheck className="w-6 h-6 text-jd-white" />
          </div>
          <div>
            <h1 className="text-jd-white font-black tracking-widest uppercase text-lg leading-none">
              Z370r
            </h1>
            <p className="text-jd-yellow text-[10px] tracking-widest font-bold uppercase leading-none mt-1">
              Control Center
            </p>
          </div>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-2">
          {items.map((item) => {
            const isActive = pathname === item.url;
            return (
              <Link
                key={item.title}
                href={item.url}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-jd-yellow text-jd-black font-bold shadow-[0_0_15px_rgba(255,222,0,0.4)]"
                    : "text-jd-white/70 hover:text-jd-white hover:bg-jd-white/10 font-medium"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="text-sm tracking-wide uppercase">
                  {item.title}
                </span>
              </Link>
            );
          })}

          <AddDeviceDialog
            trigger={
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-jd-green text-jd-white font-bold uppercase text-xs tracking-wide shadow-[0_0_12px_rgba(54,124,43,0.4)] hover:bg-jd-green/90 transition-colors">
                <PlusCircle className="w-4 h-4" />
                Agregar dispositivo
              </button>
            }
          />
        </div>

        {/* Mobile menu button (visual only for mockup) */}
        <button className="md:hidden text-jd-white p-2">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Links (simplified for mockup, just shown below header) */}
      <div className="md:hidden flex overflow-x-auto bg-jd-black/95 border-t border-jd-white/10 px-4 py-3 gap-2 no-scrollbar">
        {items.map((item) => {
          const isActive = pathname === item.url;
          return (
            <Link
              key={item.title}
              href={item.url}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-jd-yellow text-jd-black font-bold"
                  : "bg-jd-white/5 text-jd-white/70"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-xs uppercase tracking-wide">
                {item.title}
              </span>
            </Link>
          );
        })}

        <AddDeviceDialog
          trigger={
            <button className="flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap bg-jd-green text-jd-white font-bold uppercase text-xs tracking-wide">
              <PlusCircle className="w-4 h-4" />
              Agregar
            </button>
          }
        />
      </div>
    </nav>
  );
}
