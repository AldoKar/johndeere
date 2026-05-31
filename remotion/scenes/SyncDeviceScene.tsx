import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  Img,
  staticFile,
} from "remotion";

const JD_GREEN = "#367c2b";
const JD_YELLOW = "#ffde00";
const JD_BLACK = "#000000";

export const SyncDeviceScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Dialog scales in
  const dialogScale = interpolate(frame, [0, 15], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const dialogOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Scanning phase (frames 10-50): pulsing dot
  const scanPulse = Math.sin((frame - 10) * 0.3) * 0.5 + 0.5;
  const isScanning = frame < 50;

  // Device found (frame 50+): content appears
  const foundOpacity = interpolate(frame, [50, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const foundY = interpolate(frame, [50, 60], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Sync button click (frame 85+)
  const btnScale = interpolate(frame, [85, 88, 92, 95], [1, 0.95, 0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Success state (frame 95+)
  const successOpacity = interpolate(frame, [95, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: JD_BLACK,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Dialog - large and centered */}
      <div
        style={{
          transform: `scale(${dialogScale})`,
          opacity: dialogOpacity,
          width: 650,
          backgroundColor: "#151515",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 24,
          padding: 44,
          boxShadow: "0 40px 80px rgba(0,0,0,0.8)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <span style={{ color: JD_YELLOW, fontSize: 24, fontWeight: 700 }}>+</span>
          <h2 style={{ color: JD_YELLOW, fontFamily: 'system-ui, sans-serif', fontWeight: 700, fontSize: 26 }}>
            Agregar dispositivo
          </h2>
        </div>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, marginBottom: 28, fontFamily: 'system-ui, sans-serif' }}>
          Empareja un equipo cercano para empezar a controlar tu ZTrak.
        </p>

        {/* Scanning status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 18px",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.1)",
            backgroundColor: "rgba(255,255,255,0.03)",
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: isScanning ? JD_GREEN : JD_YELLOW,
              opacity: isScanning ? scanPulse * 0.5 + 0.5 : 1,
            }}
          />
          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 15, fontFamily: 'system-ui, sans-serif' }}>
            {isScanning ? "Escaneando dispositivos cercanos..." : "Dispositivo detectado"}
          </span>
        </div>

        {/* Found device content */}
        <div
          style={{
            opacity: foundOpacity,
            transform: `translateY(${foundY}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Device name */}
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.1)",
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, marginBottom: 4, fontFamily: 'system-ui, sans-serif' }}>
              Nombre del dispositivo
            </div>
            <div style={{ color: JD_YELLOW, fontSize: 22, fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>
              ZTrak Plus 370r
            </div>
          </div>

          {/* 3D preview area with product image */}
          <div
            style={{
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile(
                "Z370_Front_Left_studio_graphic_1024x576_large_c0a8a13bbe1398715c5c206ca8ea684d82eeb7e2.png"
              )}
              style={{
                width: "100%",
                display: "block",
              }}
            />
          </div>

          {/* Sync button */}
          <div style={{ transform: `scale(${btnScale})` }}>
            <div
              style={{
                width: "100%",
                padding: "16px 0",
                borderRadius: 12,
                backgroundColor: JD_YELLOW,
                color: JD_BLACK,
                fontSize: 17,
                fontWeight: 700,
                textAlign: "center",
                fontFamily: 'system-ui, sans-serif',
              }}
            >
              Sincronizar
            </div>
          </div>

          {/* Success message */}
          <div
            style={{
              opacity: successOpacity,
              textAlign: "center",
              padding: "4px 0",
            }}
          >
            <span style={{ color: JD_GREEN, fontSize: 16, fontWeight: 700, fontFamily: 'system-ui, sans-serif' }}>
              ✓ Dispositivo sincronizado correctamente
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
