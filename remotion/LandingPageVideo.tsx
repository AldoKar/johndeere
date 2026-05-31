import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { HeroScene } from "./scenes/HeroScene";
import { BurstScene } from "./scenes/BurstScene";
import { BurstScene2 } from "./scenes/BurstScene2";
import { BurstScene3 } from "./scenes/BurstScene3";
import { ShowcaseScene } from "./scenes/ShowcaseScene";
import { VersatilityScene } from "./scenes/VersatilityScene";
import { ButtonClickScene } from "./scenes/ButtonClickScene";
import { SyncDeviceScene } from "./scenes/SyncDeviceScene";
import {
  DashboardInicioScene,
  DashboardMetricasScene,
  DashboardMantenimientoScene,
  DashboardConfigScene,
} from "./scenes/DashboardScenes";
import { OutroScene } from "./scenes/OutroScene";

export const LandingPageVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Scene 1: Hero with GSAP-style zoom transition (frames 0-120) */}
      <Sequence from={0} durationInFrames={120}>
        <HeroScene />
      </Sequence>

      {/* Burst 1: "Innovando, lo, lo viejo" (frames 120-165) */}
      <Sequence from={120} durationInFrames={45}>
        <BurstScene />
      </Sequence>

      {/* Scene 2: Mower Showcase (frames 165-432) */}
      <Sequence from={165} durationInFrames={267}>
        <ShowcaseScene />
      </Sequence>

      {/* Burst 2: "Disfruta, su, flexibilidad" (frames 432-477) */}
      <Sequence from={432} durationInFrames={45}>
        <BurstScene3 />
      </Sequence>

      {/* Scene 3: Versatility Section (frames 477-687) */}
      <Sequence from={477} durationInFrames={210}>
        <VersatilityScene />
      </Sequence>

      {/* Scene 4: Button click on white background (frames 687-757) */}
      <Sequence from={687} durationInFrames={70}>
        <ButtonClickScene />
      </Sequence>

      {/* Burst 3: "Tu, tienes, el control" (frames 757-802) */}
      <Sequence from={757} durationInFrames={45}>
        <BurstScene2 />
      </Sequence>

      {/* Scene 5: Sync device dialog (frames 802-922) */}
      <Sequence from={802} durationInFrames={120}>
        <SyncDeviceScene />
      </Sequence>

      {/* Dashboard: Inicio (frames 922-1072) */}
      <Sequence from={922} durationInFrames={150}>
        <DashboardInicioScene />
      </Sequence>

      {/* Dashboard: Métricas (frames 1072-1222) */}
      <Sequence from={1072} durationInFrames={150}>
        <DashboardMetricasScene />
      </Sequence>

      {/* Dashboard: Mantenimiento (frames 1222-1372) */}
      <Sequence from={1222} durationInFrames={150}>
        <DashboardMantenimientoScene />
      </Sequence>

      {/* Dashboard: Configuración (frames 1372-1522) */}
      <Sequence from={1372} durationInFrames={150}>
        <DashboardConfigScene />
      </Sequence>

      {/* Outro: John Deere logo (frames 1522-1582, 2 seconds) */}
      <Sequence from={1522} durationInFrames={60}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
