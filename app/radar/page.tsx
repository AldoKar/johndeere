import type { Metadata } from "next";
import HumanRadar from "../components/HumanRadar";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Vision System | Z370r Autonomous Mower",
  description: "Sistema de detección humana On-Device de la podadora Z370r.",
};

export default function RadarPage() {
  return (
    <main className="bg-jd-black min-h-screen relative">
      {/* Back button */}
      <div className="absolute top-6 left-6 z-50">
        <Link 
          href="/"
          className="text-jd-white/50 hover:text-jd-white text-sm font-semibold tracking-wider transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a Inicio
        </Link>
      </div>

      <HumanRadar />
    </main>
  );
}
