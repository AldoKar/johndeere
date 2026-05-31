"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

export default function VersatilitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!textRef.current) return;

      gsap.fromTo(
        textRef.current.children,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-jd-green py-32 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16">
        {/* Left text column */}
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col">
          <div className="w-16 h-[3px] bg-jd-black mb-8" />
          <h2 className="text-jd-black text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-8">
            En Casa o <br />
            En tu negocio.
          </h2>
          <p className="text-jd-black/90 text-xl md:text-2xl font-medium leading-relaxed mb-6">
            La serie 3 nace en los hogares, pero nuestra linea{" "}
            <strong className="text-jd-yellow font-black">
              rompe con todos los límites.
            </strong>
          </p>
          <p className="text-jd-black/80 text-lg md:text-xl font-medium leading-relaxed mb-6">
            Hemos integrado la potencia de nuestra línea comercial 4 y 5 en un
            formato compacto. Su tracción adaptativa y sensores de grado militar
            la hacen la podadora definitiva: perfecta para el jardín de tu
            residencia, y lo suficientemente robusta para mantener campos de
            fútbol, parques públicos y zonas comerciales impecables.
          </p>

          <div className="mt-8 hidden md:block">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center bg-jd-black text-jd-white font-bold tracking-widest text-sm md:text-base px-8 py-4 rounded-full shadow-xl hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-1"
            >
              Abrir Dashboard de Control
            </Link>
          </div>
        </div>

        {/* Right image column */}
        <div className="w-full md:w-1/2">
          <Image
            src="/Z370_Front_Left_studio_graphic_1024x576_large_c0a8a13bbe1398715c5c206ca8ea684d82eeb7e2.png"
            alt="Podadora Autónoma Z370r"
            width={1024}
            height={576}
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Button below image on mobile only */}
        <div className="w-full md:hidden flex justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center bg-jd-black text-jd-white font-bold tracking-widest text-sm px-8 py-4 rounded-full shadow-xl hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-1"
          >
            Abrir Dashboard de Control
          </Link>
        </div>
      </div>
    </section>
  );
}
