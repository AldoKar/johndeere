import React from "react";
import { AbsoluteFill, Sequence } from "remotion";

const JD_GREEN = "#367c2b";
const JD_YELLOW = "#ffde00";
const JD_BLACK = "#000000";

interface FlashCardProps {
  text: string;
  bgColor: string;
  textColor: string;
}

const FlashCard: React.FC<FlashCardProps> = ({ text, bgColor, textColor }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h1
        style={{
          color: textColor,
          fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
          fontWeight: 900,
          fontSize: 120,
          letterSpacing: "-0.03em",
          textAlign: "center",
          userSelect: "none",
        }}
      >
        {text}
      </h1>
    </AbsoluteFill>
  );
};

export const BurstScene3: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Card 1: "Disfruta" — negro con texto blanco */}
      <Sequence from={0} durationInFrames={15}>
        <FlashCard text="Disfruta" bgColor={JD_BLACK} textColor="#ffffff" />
      </Sequence>

      {/* Card 2: "su" — amarillo con texto negro */}
      <Sequence from={15} durationInFrames={15}>
        <FlashCard text="su" bgColor={JD_YELLOW} textColor={JD_BLACK} />
      </Sequence>

      {/* Card 3: "flexibilidad" — verde con texto amarillo */}
      <Sequence from={30} durationInFrames={15}>
        <FlashCard text="flexibilidad" bgColor={JD_GREEN} textColor={JD_YELLOW} />
      </Sequence>
    </AbsoluteFill>
  );
};
