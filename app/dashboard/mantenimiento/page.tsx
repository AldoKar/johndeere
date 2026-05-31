"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Loader2Icon } from "lucide-react";

export default function MantenimientoPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowResult(false);
      return;
    }

    setShowResult(false);
    const timer = setTimeout(() => {
      setShowResult(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white">Mantenimiento</h1>
      </div>

      <div className="space-y-4">
        <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col gap-4 shadow-lg border border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Estado de Cuchillas
            </h3>
            <p className="text-white/60 text-sm">140 horas de uso restantes.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-jd-green w-[75%]" />
            </div>
            <span className="font-bold text-jd-green">75%</span>
          </div>
        </div>
        <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col gap-4 shadow-lg border border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Batería</h3>
            <p className="text-white/60 text-sm">Autonomía estimada: 4h 20m.</p>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-jd-green w-[78%]" />
              </div>
              <span className="font-bold text-jd-green">Carga 78%</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[92%]" />
              </div>
              <span className="font-bold text-blue-500">Estado 92%</span>
            </div>
          </div>
        </div>
        <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col gap-3 shadow-lg border border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Presion de llantas
            </h3>
            <p className="text-white/60 text-sm">Lecturas en PSI por rueda.</p>
          </div>
          <div className="grid gap-2 text-sm text-white/80">
            <div className="flex items-center justify-between">
              <span>Delantera izquierda</span>
              <span className="font-semibold text-white">32 PSI</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Delantera derecha</span>
              <span className="font-semibold text-white">31 PSI</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Trasera izquierda</span>
              <span className="font-semibold text-white">30 PSI</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Trasera derecha</span>
              <span className="font-semibold text-white">30 PSI</span>
            </div>
          </div>
        </div>
        <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col gap-3 shadow-lg border border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">Diagnostico</h3>
            <p className="text-white/60 text-sm">
              Corre una revision completa del sistema.
            </p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="w-full">Iniciar diagnostico</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader className={!showResult ? "sr-only" : undefined}>
                <DialogTitle>Diagnostico completado</DialogTitle>
                <DialogDescription>
                  No se ha detectado ningun error.
                </DialogDescription>
              </DialogHeader>
              {!showResult && (
                <div className="flex items-center gap-3">
                  <Loader2Icon className="size-5 animate-spin text-black" />
                  <span className="text-sm text-black/70">Analizando...</span>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
        <div className="bg-[#1c1c1e] rounded-3xl p-5 flex flex-col gap-3 shadow-lg border border-white/5">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Tecnicos cercanos John Deere
            </h3>
            <p className="text-white/60 text-sm">
              Actualiza estos numeros segun tu ciudad.
            </p>
          </div>
          <div className="grid gap-2 text-sm text-white/80">
            <div className="flex items-center justify-between">
              <span>Tecnico principal</span>
              <span className="font-semibold text-white">+52 866 141 0655</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tecnico de guardia</span>
              <span className="font-semibold text-white">+52 866 191 5655</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Central John Deere</span>
              <span className="font-semibold text-white">+52 866 442 9851</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
