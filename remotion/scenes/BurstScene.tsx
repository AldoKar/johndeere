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

export const BurstScene: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Card 1: "Innovando" — negro con texto blanco */}
      <Sequence from={0} durationInFrames={15}>
        <FlashCard text="Innovando" bgColor={JD_BLACK} textColor="#ffffff" />
      </Sequence>

      {/* Card 2: "lo" — amarillo con texto negro */}
      <Sequence from={15} durationInFrames={15}>
        <FlashCard text="lo" bgColor={JD_YELLOW} textColor={JD_BLACK} />
      </Sequence>

      {/* Card 3: "lo viejo" — verde con texto amarillo */}
      <Sequence from={30} durationInFrames={15}>
        <FlashCard text="lo viejo" bgColor={JD_GREEN} textColor={JD_YELLOW} />
      </Sequence>
    </AbsoluteFill>
  );
};
