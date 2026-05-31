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

export const ShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();

  // No fade in — starts fully visible (yellow continues from hero)
  const fadeIn = 1;

  // Section 1: "Autonomía Total" (frames 0-72)
  const s1Opacity = interpolate(frame, [6, 18, 66, 78], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1Y = interpolate(frame, [6, 18], [40, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Section 2: "Rendimiento de Campeonato" (frames 78-156)
  const s2Opacity = interpolate(frame, [78, 90, 150, 162], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s2Y = interpolate(frame, [78, 90], [40, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Section 3: "Control Total" (frames 162-267, 3.5s)
  const s3Opacity = interpolate(frame, [162, 174, 255, 267], [0, 1, 1, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s3Y = interpolate(frame, [162, 174], [40, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Image on the right side with subtle zoom
  const imgScale = interpolate(frame, [0, 267], [1, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: JD_YELLOW,
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Left: Text sections */}
        <div
          style={{
            width: "50%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 100px",
            position: "relative",
          }}
        >
          {/* Section 1 */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 100,
              right: 100,
              transform: `translateY(calc(-50% + ${s1Y}px))`,
              opacity: s1Opacity,
            }}
          >
            <div
              style={{
                width: 64,
                height: 3,
                backgroundColor: JD_GREEN,
                marginBottom: 32,
              }}
            />
            <h2
              style={{
                color: JD_BLACK,
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: 24,
              }}
            >
              Autonomía Total.
            </h2>
            <p
              style={{
                color: "rgba(0,0,0,0.8)",
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 500,
                fontSize: 28,
                lineHeight: 1.5,
              }}
            >
              La Z370r navega de forma autónoma terrenos de hasta 5,000 m².
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 32,
              }}
            >
            </div>
          </div>

          {/* Section 2 */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 100,
              right: 100,
              transform: `translateY(calc(-50% + ${s2Y}px))`,
              opacity: s2Opacity,
            }}
          >
            <div
              style={{
                width: 64,
                height: 3,
                backgroundColor: JD_BLACK,
                marginBottom: 32,
              }}
            />
            <h2
              style={{
                color: JD_BLACK,
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: 24,
              }}
            >
              Rendimiento de
              <br />
              Campeonato.
            </h2>
            <p
              style={{
                color: "rgba(0,0,0,0.8)",
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 500,
                fontSize: 28,
                lineHeight: 1.5,
              }}
            >
              Diseñada para cubrir grandes extensiones como estadios deportivos con consistencia profesional.
            </p>
          </div>

          {/* Section 3 */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 100,
              right: 100,
              transform: `translateY(calc(-50% + ${s3Y}px))`,
              opacity: s3Opacity,
            }}
          >
            <div
              style={{
                width: 64,
                height: 3,
                backgroundColor: JD_GREEN,
                marginBottom: 32,
              }}
            />
            <h2
              style={{
                color: JD_BLACK,
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 900,
                fontSize: 72,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                marginBottom: 24,
              }}
            >
              Control Total.
            </h2>
            <p
              style={{
                color: "rgba(0,0,0,0.8)",
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 500,
                fontSize: 28,
                lineHeight: 1.5,
              }}
            >
              Programa tu Z370r desde tu dispositivo móvil. Monitorea el
              progreso y ajusta la altura de corte con un par de toques.
            </p>
          </div>
        </div>

        {/* Right: Product image */}
        <div
          style={{
            width: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(
              "Z370_Front_Left_studio_graphic_1024x576_large_c0a8a13bbe1398715c5c206ca8ea684d82eeb7e2.png"
            )}
            style={{
              width: "90%",
              height: "70%",
              objectFit: "cover",
              transform: `scale(${imgScale})`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
