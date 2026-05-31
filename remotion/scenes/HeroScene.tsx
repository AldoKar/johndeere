import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const JD_GREEN = "#367c2b";
const JD_YELLOW = "#ffde00";

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1 (frames 0-40): Title and subtitle appear
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 20], [30, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [15, 35], [20, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Phase 2 (frames 40-50): Subtitle fades out (like GSAP scroll 0-15%)
  const subtitleFadeOut = interpolate(frame, [40, 50], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3 (frames 50-110): Title scales massively (like GSAP scale: 800)
  const titleScale = interpolate(frame, [50, 110], [1, 800], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  // Phase 4 (frames 75-105): Yellow overlay fades in earlier to cover gaps
  const overlayOpacity = interpolate(frame, [75, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  // Phase 5 (frames 110-120): Hold on yellow
  // Just stays yellow, transition to next scene

  const finalSubtitleOpacity = subtitleOpacity * subtitleFadeOut;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: JD_GREEN,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Yellow overlay that fades in during zoom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: JD_YELLOW,
          opacity: overlayOpacity,
          zIndex: 40,
          pointerEvents: "none",
        }}
      />

      {/* Text content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 50,
          transform: `translateY(${titleY}px) scale(${titleScale})`,
          transformOrigin: "center center",
          willChange: "transform",
        }}
      >
        <h1
          style={{
            color: JD_YELLOW,
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
            fontWeight: 900,
            fontSize: 180,
            lineHeight: 0.85,
            letterSpacing: "0.02em",
            textAlign: "center",
            opacity: titleOpacity,
            userSelect: "none",
          }}
        >
          ZTrak Plus
        </h1>
        <p
          style={{
            color: "#ffffff",
            fontFamily:
              'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
            fontWeight: 300,
            fontSize: 36,
            marginTop: 24,
            letterSpacing: "0.05em",
            textAlign: "center",
            opacity: finalSubtitleOpacity,
          }}
        >
          Tu nueva podadora autónoma
        </p>
      </div>
    </AbsoluteFill>
  );
};
