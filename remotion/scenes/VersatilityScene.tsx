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

// Windows selection box color
const SELECTION_BLUE = "rgba(0, 120, 215, 0.3)";
const SELECTION_BORDER = "rgba(0, 120, 215, 0.8)";

export const VersatilityScene: React.FC = () => {
  const frame = useCurrentFrame();

  // --- Text entrance animations (staggered like GSAP) ---
  const lineOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const lineY = interpolate(frame, [5, 15], [50, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const titleOpacity = interpolate(frame, [12, 22], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [12, 22], [50, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const p1Opacity = interpolate(frame, [19, 29], [0, 1], {
    extrapolateRight: "clamp",
  });
  const p1Y = interpolate(frame, [19, 29], [50, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const p2Opacity = interpolate(frame, [26, 36], [0, 1], {
    extrapolateRight: "clamp",
  });
  const p2Y = interpolate(frame, [26, 36], [50, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const btnOpacity = interpolate(frame, [33, 43], [0, 1], {
    extrapolateRight: "clamp",
  });
  const btnY = interpolate(frame, [33, 43], [50, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Image entrance
  const imgOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateRight: "clamp",
  });
  const imgX = interpolate(frame, [10, 25], [60, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // --- Windows selection rectangle animation on the button ---
  // Button position: approximately left:100, top:720 (based on layout)
  // Button size: approximately 370x60

  // The selection box anchor point (top-left corner where drag starts)
  const selAnchorX = 250;
  const selAnchorY = 810;

  // Phase 1 (frames 120-125): Cursor appears near button area
  const cursorOpacity = interpolate(frame, [120, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor starts above-left of button and drags to bottom-right
  const cursorX = interpolate(frame, [120, 155], [selAnchorX, selAnchorX + 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const cursorY = interpolate(frame, [120, 155], [selAnchorY, selAnchorY + 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Phase 2 (frames 125-155): Selection rectangle grows following cursor
  const selectionOpacity = interpolate(frame, [125, 128], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const selWidth = interpolate(frame, [125, 155], [0, 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const selHeight = interpolate(frame, [125, 155], [0, 70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Phase 3: No fade out — selection stays visible until scene cuts
  const cursorFadeOut = 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: JD_GREEN,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 100px",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          maxWidth: 1400,
          alignItems: "center",
          gap: 80,
        }}
      >
        {/* Left text column */}
        <div
          style={{
            width: "50%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Accent line */}
          <div
            style={{
              width: 64,
              height: 3,
              backgroundColor: JD_BLACK,
              marginBottom: 32,
              opacity: lineOpacity,
              transform: `translateY(${lineY}px)`,
            }}
          />

          {/* Title */}
          <h2
            style={{
              color: JD_BLACK,
              fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
              fontWeight: 900,
              fontSize: 80,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: 32,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
            }}
          >
            En Casa o<br />
            En tu negocio.
          </h2>

          {/* Paragraph 1 */}
          <p
            style={{
              color: "rgba(0,0,0,0.9)",
              fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
              fontWeight: 500,
              fontSize: 30,
              lineHeight: 1.5,
              marginBottom: 24,
              opacity: p1Opacity,
              transform: `translateY(${p1Y}px)`,
            }}
          >
            La serie 3 nace en los hogares, pero nuestra línea{" "}
            <span style={{ color: JD_YELLOW, fontWeight: 900 }}>
              rompe con todos los límites.
            </span>
          </p>

          {/* Paragraph 2 */}
          <p
            style={{
              color: "rgba(0,0,0,0.8)",
              fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
              fontWeight: 500,
              fontSize: 26,
              lineHeight: 1.5,
              marginBottom: 32,
              opacity: p2Opacity,
              transform: `translateY(${p2Y}px)`,
            }}
          >
            Tracción adaptativa y sensores de alta calidad: perfecta para tu
            residencia y robusta para campos deportivos.
          </p>

          {/* CTA Button */}
          <div
            style={{
              opacity: btnOpacity,
              transform: `translateY(${btnY}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: JD_BLACK,
                color: "#ffffff",
                fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
                fontWeight: 700,
                letterSpacing: "0.1em",
                fontSize: 18,
                padding: "20px 40px",
                borderRadius: 50,
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              Abrir Dashboard de Control
            </div>
          </div>
        </div>

        {/* Right image column */}
        <div
          style={{
            width: "50%",
            opacity: imgOpacity,
            transform: `translateX(${imgX}px)`,
          }}
        >
          <Img
            src={staticFile(
              "Z370_Front_Left_studio_graphic_1024x576_large_c0a8a13bbe1398715c5c206ca8ea684d82eeb7e2.png"
            )}
            style={{
              width: "100%",
              height: 600,
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      {/* Windows-style cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          opacity: cursorOpacity * cursorFadeOut,
          zIndex: 100,
          pointerEvents: "none",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          style={{ filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.5))" }}
        >
          <path
            d="M5 3L5 20L9.5 15.5L13 21L15 20L11.5 14L17 14L5 3Z"
            fill="white"
            stroke="black"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Windows-style selection rectangle */}
      <div
        style={{
          position: "absolute",
          left: selAnchorX,
          top: selAnchorY,
          width: selWidth,
          height: selHeight,
          backgroundColor: SELECTION_BLUE,
          border: `1.5px solid ${SELECTION_BORDER}`,
          opacity: selectionOpacity * cursorFadeOut,
          zIndex: 99,
          pointerEvents: "none",
          borderRadius: 1,
        }}
      />
    </AbsoluteFill>
  );
};
