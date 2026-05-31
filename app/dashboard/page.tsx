"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const MOWER_OPTIONS = [
  "Patio trasero",
  "Patio frontal",
  "Estadio zona 1",
  "Estadio zona 2",
];

type QuickActionDialogProps = {
  title: string;
  description: string;
  buttonClassName: string;
  buttonLabel: string;
  confirmLabel: string;
};

function QuickActionDialog({
  title,
  description,
  buttonClassName,
  buttonLabel,
  confirmLabel,
}: QuickActionDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={buttonClassName}>{buttonLabel}</Button>
      </DialogTrigger>
      <DialogContent className="border border-jd-white/10 bg-jd-black text-jd-white">
        <DialogHeader>
          <DialogTitle className="text-jd-yellow">{title}</DialogTitle>
          <DialogDescription className="text-jd-white/60">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end">
          <DialogClose asChild>
            <Button className="bg-jd-yellow text-jd-black hover:bg-jd-yellow/90">
              {confirmLabel}
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function DashboardPage() {
  const [selectedMower, setSelectedMower] = useState(MOWER_OPTIONS[0]);

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-white">
            Seleccion de cortadora
          </h2>
          <div className="flex items-center justify-between gap-3">
            <p className="text-white/60 text-sm">
              Elige la zona activa para monitoreo y ajustes.
            </p>
            <select
              value={selectedMower}
              onChange={(event) => setSelectedMower(event.target.value)}
              className="bg-black/50 border border-white/10 text-white px-3 py-2 rounded-lg outline-none text-sm font-medium focus:border-jd-green"
            >
              {MOWER_OPTIONS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Status Card */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col shadow-lg border border-white/5">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-1">
              {selectedMower}
            </h2>
            <p className="text-white/70 text-sm leading-snug">
              Foco de carga: Rendimiento óptimo en cortes de intensidad baja.
            </p>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <h3 className="text-white/80 font-medium mb-3">
          Recomendación de Corte
        </h3>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg">Programar a las 9h</h4>
            <p className="text-white/60 text-sm">
              El clima será óptimo para mantener el césped.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white/80 font-medium">Acciones rapidas</h3>
          <span className="text-white/40 text-xs">Control inmediato</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickActionDialog
            title="Confirmar inicio"
            description={`Se iniciara el corte en ${selectedMower}. Confirma para continuar.`}
            buttonClassName="bg-jd-green text-jd-white hover:bg-jd-green/90"
            buttonLabel="Iniciar corte"
            confirmLabel="Confirmar"
          />
          <QuickActionDialog
            title="Confirmar pausa"
            description={`Se pausara el corte en ${selectedMower}.`}
            buttonClassName="bg-jd-yellow text-jd-black hover:bg-jd-yellow/90"
            buttonLabel="Pausar"
            confirmLabel="Confirmar"
          />
          <QuickActionDialog
            title="Regresar a base"
            description={`La cortadora regresara a la base desde ${selectedMower}.`}
            buttonClassName="bg-white text-black hover:bg-white/90"
            buttonLabel="Regresar a base"
            confirmLabel="Confirmar"
          />
          <QuickActionDialog
            title="Activar modo silencioso"
            description={`Se activara el modo silencioso en ${selectedMower}.`}
            buttonClassName="bg-white/10 text-white hover:bg-white/20"
            buttonLabel="Modo silencioso"
            confirmLabel="Confirmar"
          />
        </div>
      </div>

      {/* Mini Map */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white/80 font-medium">Mapa rapido</h3>
          <span className="text-white/40 text-xs">Progreso 62%</span>
        </div>
        <div className="grid grid-cols-12 gap-1">
          {Array.from({ length: 144 }).map((_, index) => {
            const isCut = index % 5 === 0 || index % 7 === 0;
            const isActive = index === 82;
            return (
              <div
                key={index}
                className={`h-3 w-3 rounded-sm border border-white/5 ${
                  isActive
                    ? "bg-jd-yellow"
                    : isCut
                      ? "bg-jd-green/70"
                      : "bg-white/5"
                }`}
              />
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-white/50">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-jd-green/70" />
            Pendiente
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-jd-yellow" />
            En progreso
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded bg-white/20" />
            Cortado
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 mb-2 px-2">
        <h2 className="text-xl font-bold text-white">De un vistazo</h2>
        <button className="text-blue-400 text-sm font-medium">Ver todo</button>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Card A */}
        <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg flex flex-col border border-white/5 h-48 relative">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-white/80 text-sm font-medium">Velocidad</span>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border-4 border-l-red-500 border-r-blue-500 border-t-jd-green border-b-jd-yellow flex items-center justify-center">
              <span className="text-3xl font-bold text-white">62</span>
            </div>
          </div>
        </div>

        {/* Card B */}
        <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg flex flex-col border border-white/5 h-48 relative">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-white/80 text-sm font-medium">Batería</span>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border-4 border-white/10 border-l-blue-500 border-b-blue-500 flex items-center justify-center">
              <span className="text-3xl font-bold text-white">50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent History */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white/80 font-medium">Historial reciente</h3>
          <button className="text-blue-400 text-sm font-medium">
            Ver todo
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { label: "Corte completo", time: "Hoy 09:10", detail: "42 min" },
            {
              label: "Pausa por lluvia",
              time: "Ayer 18:05",
              detail: "Reanudado",
            },
            {
              label: "Regreso a base",
              time: "Ayer 16:40",
              detail: "Bateria 22%",
            },
          ].map((item) => (
            <div
              key={item.label + item.time}
              className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
            >
              <div>
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-white/50 text-xs">{item.time}</p>
              </div>
              <span className="text-white/60 text-xs font-medium">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
