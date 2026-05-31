import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const JD_BLACK = "#000000";

export const ButtonClickScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Button appears immediately centered on white background
  // Cursor starts off-screen top-right and moves to center of button
  const cursorOpacity = interpolate(frame, [5, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cursor moves from top-right toward the button center
  const cursorX = interpolate(frame, [5, 40], [1400, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const cursorY = interpolate(frame, [5, 40], [200, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Click animation (frame 45): button depresses slightly
  const btnScale = interpolate(frame, [45, 48, 52, 55], [1, 0.95, 0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Click ripple effect
  const rippleScale = interpolate(frame, [48, 65], [0, 2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rippleOpacity = interpolate(frame, [48, 65], [0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Button centered */}
      <div style={{ position: "relative" }}>
        {/* Ripple effect */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 200,
            height: 200,
            marginTop: -100,
            marginLeft: -100,
            borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.15)",
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
            pointerEvents: "none",
          }}
        />

        {/* The button */}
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
            fontSize: 24,
            padding: "28px 56px",
            borderRadius: 50,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            transform: `scale(${btnScale})`,
            cursor: "pointer",
          }}
        >
          Abrir Dashboard de Control
        </div>
      </div>

      {/* Windows-style cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          opacity: cursorOpacity,
          zIndex: 100,
          pointerEvents: "none",
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          style={{ filter: "drop-shadow(1px 1px 2px rgba(0,0,0,0.4))" }}
        >
          <path
            d="M5 3L5 20L9.5 15.5L13 21L15 20L11.5 14L17 14L5 3Z"
            fill="white"
            stroke="black"
            strokeWidth="1"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
