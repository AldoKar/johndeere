"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const TOTAL_METERS = 8;
const CELL_PIXEL_SIZE = 28;

export default function ConfiguracionPage() {
  const [silentMode, setSilentMode] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [deviceName, setDeviceName] = useState("ZTrak Plus 370r");
  const [cutSchedule, setCutSchedule] = useState("08:30");
  const [heightLimit, setHeightLimit] = useState("5 cm");
  const [cellMeters, setCellMeters] = useState(1);
  const gridSize = Math.round(TOTAL_METERS / cellMeters);
  const gridCells = Array.from(
    { length: gridSize * gridSize },
    (_, index) => index,
  );
  const [cutCells, setCutCells] = useState<Set<number>>(new Set());

  const handleCellToggle = (index: number) => {
    setCutCells((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="mb-2">
        <h1 className="text-2xl font-bold text-white">Configuración</h1>
      </div>

      <div className="bg-[#1c1c1e] rounded-3xl overflow-hidden divide-y divide-white/5 shadow-lg border border-white/5">
        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold">Modo Silencioso</h3>
            <button
              type="button"
              role="switch"
              aria-checked={silentMode}
              onClick={() => setSilentMode((prev) => !prev)}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                silentMode ? "bg-jd-green" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  silentMode ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>
          <p className="text-white/50 text-sm">
            Velocidad baja para cortes nocturnos.
          </p>
        </div>

        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold">Notificaciones Push</h3>
            <button
              type="button"
              role="switch"
              aria-checked={pushNotifications}
              onClick={() => setPushNotifications((prev) => !prev)}
              className={`w-12 h-6 rounded-full relative transition-colors ${
                pushNotifications ? "bg-jd-green" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                  pushNotifications ? "right-1" : "left-1"
                }`}
              />
            </button>
          </div>
          <p className="text-white/50 text-sm">
            Alertas de ruta y batería baja.
          </p>
        </div>

        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-white font-bold">Nombre de la maquina</h3>
            <input
              value={deviceName}
              onChange={(event) => setDeviceName(event.target.value)}
              className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green"
              placeholder="Ej. Patio trasero"
            />
          </div>
          <p className="text-white/50 text-sm">
            Este nombre aparecera en el panel principal.
          </p>
        </div>

        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-white font-bold">Agendar horario de cortada</h3>
            <input
              type="time"
              value={cutSchedule}
              onChange={(event) => setCutSchedule(event.target.value)}
              className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-white font-bold">Limite de altura de pasto</h3>
            <select
              value={heightLimit}
              onChange={(event) => setHeightLimit(event.target.value)}
              className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green"
            >
              <option>4 cm</option>
              <option>5 cm</option>
              <option>6 cm</option>
              <option>7 cm</option>
              <option>8 cm</option>
            </select>
          </div>
          <p className="text-white/50 text-sm">
            Define el horario y el limite maximo antes de cortar.
          </p>
        </div>

        <div className="p-5 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold">Altura de Corte</h3>
            <select className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green">
              <option>40 mm</option>
              <option>50 mm</option>
              <option>60 mm</option>
              <option>70 mm</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <h3 className="text-white font-bold">
              Distancia entre chasis y cuchillas
            </h3>
            <select className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green">
              <option>35 mm</option>
              <option>30 mm</option>
              <option>25 mm</option>
              <option>20 mm</option>
              <option>15 mm</option>
            </select>
          </div>
        </div>

        <div className="p-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-white font-bold">Area de corte</h3>
            <p className="text-white/50 text-sm">
              Define que zonas se cortan y cuales no.
            </p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-jd-green text-jd-white hover:bg-jd-green/90">
                Modificar area
              </Button>
            </DialogTrigger>
            <DialogContent className="border border-jd-white/10 bg-jd-black text-jd-white max-w-3xl">
              <DialogHeader>
                <DialogTitle className="text-jd-yellow">
                  Mapa {gridSize}x{gridSize}
                </DialogTitle>
                <DialogDescription className="text-jd-white/60">
                  Selecciona las zonas donde el pasto se cortara.
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-white/70 text-sm">Escala</label>
                    <select
                      value={cellMeters}
                      onChange={(event) =>
                        setCellMeters(Number(event.target.value))
                      }
                      className="bg-black/50 border border-white/10 text-white px-3 py-1.5 rounded-lg outline-none text-sm font-medium focus:border-jd-green"
                    >
                      <option value={0.5}>0.5 m x 0.5 m</option>
                      <option value={1}>1 m x 1 m</option>
                      <option value={2}>2 m x 2 m</option>
                    </select>
                    <span className="text-white/60 text-xs">
                      Total: {TOTAL_METERS} m x {TOTAL_METERS} m
                    </span>
                  </div>
                </div>

                <div
                  className="grid gap-1 place-content-start"
                  style={{
                    gridTemplateColumns: `repeat(${gridSize}, minmax(0, ${CELL_PIXEL_SIZE}px))`,
                  }}
                >
                  {gridCells.map((index) => {
                    const isCut = cutCells.has(index);

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleCellToggle(index)}
                        className={`rounded-[4px] border border-white/10 transition-colors ${
                          isCut
                            ? "bg-jd-green/80"
                            : "bg-white/5 hover:bg-white/10"
                        }`}
                        style={{
                          height: `${CELL_PIXEL_SIZE}px`,
                          width: `${CELL_PIXEL_SIZE}px`,
                        }}
                      />
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-white/50">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-3 w-3 rounded bg-jd-green/80" />
                    Pasto a cortar
                  </span>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <Link href="/radar">
          <Button className="bg-red-600 text-white hover:bg-red-700 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Sistema de Seguridad
          </Button>
        </Link>
        <Button className="bg-white text-black hover:bg-white/90">
          Guardar cambios
        </Button>
      </div>
    </div>
  );
}
