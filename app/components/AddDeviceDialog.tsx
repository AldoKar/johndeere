"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const MowerCanvas = dynamic(() => import("./MowerCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-8 w-8 rounded-full border-2 border-jd-white/20 border-t-jd-yellow animate-spin" />
    </div>
  ),
});

const DEVICE_NAME = "ZTrak Plus 370r";

type AddDeviceDialogProps = {
  trigger: ReactNode;
};

export default function AddDeviceDialog({ trigger }: AddDeviceDialogProps) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"scanning" | "found">("scanning");

  useEffect(() => {
    if (!open) return;

    setStatus("scanning");
    const timer = window.setTimeout(() => setStatus("found"), 2200);

    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="border border-jd-white/10 bg-jd-black text-jd-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-jd-yellow">
            <PlusCircle className="h-5 w-5" />
            Agregar dispositivo
          </DialogTitle>
          <DialogDescription className="text-jd-white/70">
            Empareja un equipo cercano para empezar a controlar tu ZTrak.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-5 space-y-5">
          <div className="flex items-center gap-3 rounded-lg border border-jd-white/10 bg-jd-white/5 px-4 py-3">
            <div
              className={`h-2.5 w-2.5 rounded-full ${
                status === "scanning"
                  ? "bg-jd-green animate-pulse"
                  : "bg-jd-yellow"
              }`}
            />
            <p className="text-sm text-jd-white/80">
              {status === "scanning"
                ? "Escaneando dispositivos cercanos..."
                : "Dispositivo detectado"}
            </p>
          </div>

          <div
            className={`space-y-4 transition-all duration-500 ${
              status === "scanning"
                ? "opacity-0 translate-y-2 pointer-events-none"
                : "opacity-100 translate-y-0"
            }`}
          >
            <div className="rounded-xl border border-jd-white/10 bg-jd-white/5 px-4 py-3">
              <p className="text-xs text-jd-white/60">Nombre del dispositivo</p>
              <p className="text-lg font-bold text-jd-yellow">{DEVICE_NAME}</p>
            </div>

            <div className="relative h-44 overflow-hidden rounded-xl border border-jd-white/10 bg-jd-black">
              {status === "found" && (
                <div className="absolute inset-0 opacity-70">
                  <MowerCanvas modelScale={0.0018} />
                </div>
              )}
            </div>

            <Button className="w-full bg-jd-yellow text-jd-black hover:bg-jd-yellow/90">
              Sincronizar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
