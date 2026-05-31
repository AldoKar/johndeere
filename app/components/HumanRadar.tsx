"use client";

import { useEffect, useRef, useState } from "react";
import "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

export default function HumanRadar() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isHumanDetected, setIsHumanDetected] = useState(false);
  const [detections, setDetections] = useState<{ class: string; score: number }[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let animationFrameId: number;
    let localStream: MediaStream | null = null;
    let model: cocoSsd.ObjectDetection | null = null;

    const setupCameraAndModel = async () => {
      try {
        // 1. Iniciar la cámara (cámara trasera si está en móvil)
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        localStream = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          // Esperar a que el video cargue los metadatos para reproducirse
          await new Promise((resolve) => {
            if (!videoRef.current) return;
            videoRef.current.onloadedmetadata = () => {
              resolve(null);
            };
          });
          await videoRef.current.play();
        }

        // 2. Cargar el modelo COCO-SSD
        model = await cocoSsd.load();
        setIsModelLoaded(true);

        // 3. Iniciar el bucle de detección (usando requestAnimationFrame y setTimeout o setInterval)
        const detectFrame = async () => {
          if (videoRef.current && model && videoRef.current.readyState === 4) {
            const predictions = await model.detect(videoRef.current);
            const hasPerson = predictions.some((p) => p.class === "person");
            setIsHumanDetected(hasPerson);
            setDetections(
              predictions.map((p) => ({ class: p.class, score: p.score }))
            );
          }
          // Llamar de nuevo después de un breve delay para no sobrecargar el hilo
          setTimeout(() => {
            animationFrameId = requestAnimationFrame(detectFrame);
          }, 300); // Se revisa aprox ~3 veces por segundo
        };

        detectFrame();
      } catch (err) {
        console.error("Error inicializando cámara o modelo:", err);
        setError(
          "No se pudo acceder a la cámara o cargar el modelo. Verifica los permisos de tu navegador."
        );
      }
    };

    setupCameraAndModel();

    // Cleanup: apagar la cámara al desmontar el componente
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  if (error) {
    return (
      <div className="w-full h-screen bg-jd-black flex items-center justify-center p-6 text-center">
        <p className="text-red-500 font-bold">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-jd-black flex flex-col items-center justify-center px-4 py-6 md:p-6 font-sans">
      <div className="max-w-3xl w-full flex flex-col items-center">
        <div className="text-center mb-4 md:mb-8">
          <h2 className="text-jd-white text-xl md:text-3xl font-black tracking-tight">
            Sistema de Vision 
          </h2>
          <p className="text-jd-white/50 text-[10px] md:text-sm mt-1 md:mt-2 uppercase tracking-[0.2em]">
            (Modelo en prueba)
          </p>
        </div>

        {/* Video Container */}
        <div className="relative w-full aspect-[9/14] md:aspect-video rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl transition-all duration-300">
          {!isModelLoaded && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-jd-black/90 backdrop-blur-sm">
              <div className="w-8 h-8 md:w-10 md:h-10 border-4 border-jd-yellow/30 border-t-jd-yellow rounded-full animate-spin mb-3 md:mb-4" />
              <p className="text-jd-yellow font-bold tracking-widest text-xs md:text-sm">
                Calibrando sensores JD...
              </p>
            </div>
          )}

          {/* Border changes color dynamically based on detection */}
          <div
            className={`absolute inset-0 z-10 border-4 md:border-[6px] rounded-2xl md:rounded-3xl transition-colors duration-300 pointer-events-none ${
              isHumanDetected ? "border-jd-yellow" : "border-jd-green"
            }`}
          />

          <video
            ref={videoRef}
            className="w-full h-full object-cover bg-jd-black"
            playsInline
            muted
          />
        </div>

        {/* Status indicator */}
        <div className="mt-4 md:mt-8 h-12 md:h-16 flex items-center justify-center transition-all duration-300 w-full">
          {isModelLoaded ? (
            isHumanDetected ? (
              <div className="bg-jd-yellow text-jd-black px-4 md:px-6 py-2.5 md:py-3 rounded-full font-black text-sm md:text-xl tracking-wide shadow-[0_0_20px_rgba(255,222,0,0.4)] w-full max-w-md text-center">
                ¡Humano detectado!
              </div>
            ) : (
              <div className="text-jd-green font-black text-base md:text-xl tracking-[0.2em] md:tracking-[0.3em] w-full text-center">
                Zona despejada
              </div>
            )
          ) : (
            <div className="text-jd-white/20 text-xs md:text-sm tracking-widest">
              Iniciando sistema...
            </div>
          )}
        </div>

        {/* Detections list */}
        {isModelLoaded && detections.length > 0 && (
          <div className="mt-4 w-full">
            <p className="text-jd-white/40 text-xs mb-2">Objetos detectados:</p>
            <div className="flex flex-wrap gap-2">
              {detections.map((d, i) => (
                <div
                  key={`${d.class}-${i}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    d.class === "person"
                      ? "bg-jd-yellow/20 text-jd-yellow border border-jd-yellow/30"
                      : "bg-white/5 text-white/70 border border-white/10"
                  }`}
                >
                  {d.class} <span className="text-white/40 ml-1">{Math.round(d.score * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
