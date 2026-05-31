"use client";

import { useEffect, useRef, useState } from "react";
import "@tensorflow/tfjs";
import * as cocoSsd from "@tensorflow-models/coco-ssd";

export default function HumanRadar() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isHumanDetected, setIsHumanDetected] = useState(false);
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
            // Buscar si hay alguna predicción de la clase 'person'
            const hasPerson = predictions.some((p) => p.class === "person");
            setIsHumanDetected(hasPerson);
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
    <div className="w-full min-h-screen bg-jd-black flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-3xl w-full flex flex-col items-center">
        <div className="text-center mb-8">
          <h2 className="text-jd-white text-3xl font-black tracking-tight">
            Z370r <span className="text-jd-green">Vision System</span>
          </h2>
          <p className="text-jd-white/50 text-sm mt-2 uppercase tracking-[0.2em]">
            On-Device AI Safety Radar
          </p>
        </div>

        {/* Video Container */}
        <div className="relative w-full aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300">
          {!isModelLoaded && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-jd-black/90 backdrop-blur-sm">
              <div className="w-10 h-10 border-4 border-jd-yellow/30 border-t-jd-yellow rounded-full animate-spin mb-4" />
              <p className="text-jd-yellow font-bold tracking-widest text-sm animate-pulse uppercase">
                Calibrando sensores JD...
              </p>
            </div>
          )}

          {/* Border changes color dynamically based on detection */}
          <div
            className={`absolute inset-0 z-10 border-[6px] rounded-3xl transition-colors duration-300 pointer-events-none ${
              isHumanDetected ? "border-jd-yellow animate-pulse" : "border-jd-green"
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
        <div className="mt-8 h-16 flex items-center justify-center transition-all duration-300 w-full">
          {isModelLoaded ? (
            isHumanDetected ? (
              <div className="bg-jd-yellow text-jd-black px-6 py-3 rounded-full font-black text-lg md:text-xl tracking-wide shadow-[0_0_20px_rgba(255,222,0,0.4)] animate-pulse w-full max-w-md text-center">
                ¡PRECAUCIÓN: HUMANO DETECTADO!
              </div>
            ) : (
              <div className="text-jd-green font-black text-lg md:text-xl tracking-[0.3em] uppercase w-full text-center">
                Zona Despejada
              </div>
            )
          ) : (
            <div className="text-jd-white/20 text-sm uppercase tracking-widest">
              Iniciando sistema...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
