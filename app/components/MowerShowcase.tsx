"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

// Dynamic import prevents SSR issues with Three.js
const MowerCanvas = dynamic(() => import("./MowerCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-jd-black/20 border-t-jd-black rounded-full animate-spin" />
    </div>
  ),
});

export default function MowerShowcase() {
  return (
    <section id="showcase" className="relative w-full bg-jd-yellow">
      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-[1400px] mx-auto">
        
        {/* 3D Model: Sticky Background on Mobile, Right Column on Desktop */}
        <div className="col-start-1 row-start-1 md:col-start-2 w-full h-screen sticky top-0 z-0">
          <MowerCanvas />
          
          <div className="absolute top-8 right-8 z-10 pointer-events-none hidden md:block"></div>
        </div>

        {/* Text Layer: Foreground on Mobile, Left Column on Desktop */}
        <div className="col-start-1 row-start-1 md:col-start-1 w-full flex flex-col relative z-10 px-6 md:px-16 lg:px-24 pointer-events-none">
          
          {/* Section 1 */}
          <div className="min-h-screen flex flex-col justify-center py-20 pointer-events-auto">
            <div className="w-16 h-[3px] bg-jd-green mb-8" />
            <h2 className="text-jd-black text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Autonomía Total.
            </h2>
            <p className="text-jd-black/80 text-lg md:text-xl font-medium leading-relaxed mb-8">
              Ideal para dueños de jardines amplios que buscan un corte perfecto
              sin esfuerzo. La Z370r navega de forma autónoma terrenos de hasta
              5,000 m², sorteando obstáculos y adaptándose al terreno con
              precisión milimétrica.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-jd-green" />
              <span className="text-jd-black/70 text-sm font-bold tracking-wide">
                Navegación GPS Avanzada
              </span>
            </div>
          </div>

          {/* Section 2 */}
          <div className="min-h-screen flex flex-col justify-center py-20 pointer-events-auto">
            <div className="w-16 h-[3px] bg-jd-black mb-8" />
            <h2 className="text-jd-black text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Rendimiento de<br/>Campeonato.
            </h2>
            <p className="text-jd-black/80 text-lg md:text-xl font-medium leading-relaxed mb-8">
              Diseñada para cubrir grandes extensiones como estadios deportivos
              y campos de golf con una consistencia de corte que supera los
              estándares profesionales. Operando en silencio total durante la noche.
            </p>
          </div>
          
          {/* Section 3 */}
          <div className="min-h-screen flex flex-col justify-center py-20 pointer-events-auto">
            <div className="w-16 h-[3px] bg-jd-green mb-8" />
            <h2 className="text-jd-black text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Control Total.
            </h2>
            <p className="text-jd-black/80 text-lg md:text-xl font-medium leading-relaxed mb-8">
              Programa tu Z370r desde tu dispositivo móvil. Monitorea el progreso, 
              establece zonas prohibidas y ajusta la altura de corte, todo con un par 
              de toques. Disfruta de un césped perfecto cada día sin levantar un dedo.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
