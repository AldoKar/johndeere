import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";

const JD_GREEN = "#367c2b";
const JD_YELLOW = "#ffde00";
const JD_BLACK = "#000000";

// Phone mockup wrapper
const PhoneMockup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: 380,
      height: 780,
      borderRadius: 50,
      border: "8px solid #333",
      backgroundColor: "#1c1c1e",
      overflow: "hidden",
      boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
      position: "relative",
    }}
  >
    {/* Notch */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: 150,
        height: 30,
        backgroundColor: "#000",
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        zIndex: 10,
      }}
    />
    {/* Screen content */}
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        padding: "40px 16px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {children}
    </div>
  </div>
);

// Sidebar indicator
const SidebarIndicator: React.FC<{ activeIndex: number }> = ({ activeIndex }) => {
  const items = ["Inicio", "Métricas", "Mantenimiento", "Configuración"];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: "16px 12px",
        backgroundColor: "rgba(0,0,0,0.8)",
        borderTopRightRadius: 16,
        borderBottomRightRadius: 16,
      }}
    >
      {items.map((item, i) => (
        <div
          key={item}
          style={{
            fontSize: 11,
            fontWeight: i === activeIndex ? 800 : 500,
            color: i === activeIndex ? JD_YELLOW : "rgba(255,255,255,0.5)",
            fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
            padding: "6px 10px",
            borderRadius: 8,
            backgroundColor: i === activeIndex ? "rgba(255,255,255,0.1)" : "transparent",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
};

// ============ SCENE 1: INICIO ============
export const DashboardInicioScene: React.FC = () => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const phoneOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const phoneX = interpolate(frame, [10, 25], [50, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: JD_BLACK, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 100px" }}>
      <SidebarIndicator activeIndex={0} />
      <div style={{ display: "flex", width: "100%", maxWidth: 1400, alignItems: "center", gap: 80 }}>
        {/* Text column */}
        <div style={{ width: "50%", opacity: textOpacity, transform: `translateY(${textY}px)` }}>
          <div style={{ width: 64, height: 3, backgroundColor: JD_GREEN, marginBottom: 28 }} />
          <h2 style={{ color: "#fff", fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.1, marginBottom: 24 }}>
            Inicio
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: 'system-ui, sans-serif', fontWeight: 500, fontSize: 26, lineHeight: 1.5, marginBottom: 20 }}>
            Panel principal con el estado de tu podadora, acciones rápidas y un mapa de progreso en tiempo real.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Selección de zona activa", "Acciones rápidas de control", "Mapa de progreso en vivo"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: JD_GREEN }} />
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 18, fontFamily: 'system-ui, sans-serif', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Phone column */}
        <div style={{ width: "50%", display: "flex", justifyContent: "center", opacity: phoneOpacity, transform: `translateX(${phoneX}px)` }}>
          <PhoneMockup>
            {/* Mini dashboard UI */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Patio trasero</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }}>Rendimiento óptimo</div>
            </div>
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 8 }}>Acciones rápidas</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div style={{ backgroundColor: JD_GREEN, color: "#fff", fontSize: 10, fontWeight: 700, padding: "8px 12px", borderRadius: 8 }}>Iniciar</div>
                <div style={{ backgroundColor: JD_YELLOW, color: "#000", fontSize: 10, fontWeight: 700, padding: "8px 12px", borderRadius: 8 }}>Pausar</div>
                <div style={{ backgroundColor: "#fff", color: "#000", fontSize: 10, fontWeight: 700, padding: "8px 12px", borderRadius: 8 }}>Base</div>
              </div>
            </div>
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>Mapa rápido</span>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>62%</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 3 }}>
                {Array.from({ length: 50 }).map((_, i) => (
                  <div key={i} style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: i % 3 === 0 ? JD_GREEN : i === 22 ? JD_YELLOW : "rgba(255,255,255,0.08)" }} />
                ))}
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14, textAlign: "center" }}>
                <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>62</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Velocidad</div>
              </div>
              <div style={{ flex: 1, backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14, textAlign: "center" }}>
                <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>50%</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Batería</div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 2: MÉTRICAS ============
export const DashboardMetricasScene: React.FC = () => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const phoneOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const phoneX = interpolate(frame, [10, 25], [50, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  // Animated chart line
  const chartProgress = interpolate(frame, [20, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: JD_BLACK, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 100px" }}>
      <SidebarIndicator activeIndex={1} />
      <div style={{ display: "flex", width: "100%", maxWidth: 1400, alignItems: "center", gap: 80 }}>
        <div style={{ width: "50%", opacity: textOpacity, transform: `translateY(${textY}px)` }}>
          <div style={{ width: 64, height: 3, backgroundColor: JD_YELLOW, marginBottom: 28 }} />
          <h2 style={{ color: "#fff", fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.1, marginBottom: 24 }}>
            Métricas
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: 'system-ui, sans-serif', fontWeight: 500, fontSize: 26, lineHeight: 1.5, marginBottom: 20 }}>
            Visualiza el rendimiento de tu podadora con gráficas detalladas de consumo energético, altura de pasto y humedad del suelo.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Consumo energético diario", "Altura de pasto por zona", "Humedad del suelo en tiempo real"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: JD_YELLOW }} />
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 18, fontFamily: 'system-ui, sans-serif', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: "50%", display: "flex", justifyContent: "center", opacity: phoneOpacity, transform: `translateX(${phoneX}px)` }}>
          <PhoneMockup>
            <div style={{ color: "#fff", fontSize: 16, fontWeight: 800, padding: "0 4px" }}>Métricas</div>
            {/* Chart 1 */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 10 }}>Consumo por día (kWh)</div>
              <svg width="100%" height="80" viewBox="0 0 300 80">
                <polyline
                  points="0,60 50,45 100,65 150,35 200,50 250,25 300,40"
                  fill="none"
                  stroke={JD_YELLOW}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="500"
                  strokeDashoffset={500 * (1 - chartProgress)}
                />
              </svg>
            </div>
            {/* Chart 2 */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, marginBottom: 10 }}>Altura de pasto (cm)</div>
              <svg width="100%" height="80" viewBox="0 0 300 80">
                <polyline
                  points="0,30 50,35 100,45 150,40 200,32 250,42 300,48"
                  fill="none"
                  stroke={JD_GREEN}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="500"
                  strokeDashoffset={500 * (1 - chartProgress)}
                />
              </svg>
            </div>
            {/* Stats */}
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14, textAlign: "center" }}>
                <div style={{ color: "#fff", fontSize: 20, fontWeight: 800 }}>4.8cm</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Pasto prom.</div>
              </div>
              <div style={{ flex: 1, backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14, textAlign: "center" }}>
                <div style={{ color: "#fff", fontSize: 20, fontWeight: 800 }}>62%</div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Humedad</div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 3: MANTENIMIENTO ============
export const DashboardMantenimientoScene: React.FC = () => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const phoneOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const phoneX = interpolate(frame, [10, 25], [50, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  // Animated progress bars
  const barProgress = interpolate(frame, [25, 55], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ backgroundColor: JD_BLACK, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 100px" }}>
      <SidebarIndicator activeIndex={2} />
      <div style={{ display: "flex", width: "100%", maxWidth: 1400, alignItems: "center", gap: 80 }}>
        <div style={{ width: "50%", opacity: textOpacity, transform: `translateY(${textY}px)` }}>
          <div style={{ width: 64, height: 3, backgroundColor: "#38BDF8", marginBottom: 28 }} />
          <h2 style={{ color: "#fff", fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.1, marginBottom: 24 }}>
            Mantenimiento
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: 'system-ui, sans-serif', fontWeight: 500, fontSize: 26, lineHeight: 1.5, marginBottom: 20 }}>
            Monitorea el desgaste de cuchillas, estado de batería, presión de llantas y ejecuta diagnósticos completos del sistema.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Estado de cuchillas en tiempo real", "Batería y autonomía estimada", "Diagnóstico completo del sistema"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#38BDF8" }} />
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 18, fontFamily: 'system-ui, sans-serif', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: "50%", display: "flex", justifyContent: "center", opacity: phoneOpacity, transform: `translateX(${phoneX}px)` }}>
          <PhoneMockup>
            <div style={{ color: "#fff", fontSize: 16, fontWeight: 800, padding: "0 4px" }}>Mantenimiento</div>
            {/* Cuchillas */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Cuchillas</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, marginBottom: 8 }}>140h restantes</div>
              <div style={{ height: 8, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${75 * barProgress}%`, backgroundColor: JD_GREEN, borderRadius: 4 }} />
              </div>
            </div>
            {/* Batería */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Batería</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, marginBottom: 8 }}>Autonomía: 4h 20m</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ height: 8, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${78 * barProgress}%`, backgroundColor: JD_GREEN, borderRadius: 4 }} />
                </div>
                <div style={{ height: 8, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${92 * barProgress}%`, backgroundColor: "#38BDF8", borderRadius: 4 }} />
                </div>
              </div>
            </div>
            {/* Presión */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Presión de llantas</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                {["32 PSI", "31 PSI", "30 PSI", "30 PSI"].map((psi, i) => (
                  <div key={i} style={{ backgroundColor: "rgba(255,255,255,0.05)", borderRadius: 8, padding: "6px 10px", textAlign: "center" }}>
                    <div style={{ color: "#fff", fontSize: 14, fontWeight: 700 }}>{psi}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>{["DI", "DD", "TI", "TD"][i]}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Diagnóstico */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "10px 20px", borderRadius: 10 }}>
                Iniciar diagnóstico
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============ SCENE 4: CONFIGURACIÓN ============
export const DashboardConfigScene: React.FC = () => {
  const frame = useCurrentFrame();

  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const phoneOpacity = interpolate(frame, [10, 25], [0, 1], { extrapolateRight: "clamp" });
  const phoneX = interpolate(frame, [10, 25], [50, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  // Toggle animation
  const toggleOn = frame > 35;

  return (
    <AbsoluteFill style={{ backgroundColor: JD_BLACK, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 100px" }}>
      <SidebarIndicator activeIndex={3} />
      <div style={{ display: "flex", width: "100%", maxWidth: 1400, alignItems: "center", gap: 80 }}>
        <div style={{ width: "50%", opacity: textOpacity, transform: `translateY(${textY}px)` }}>
          <div style={{ width: 64, height: 3, backgroundColor: "#fff", marginBottom: 28 }} />
          <h2 style={{ color: "#fff", fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 64, lineHeight: 1.1, marginBottom: 24 }}>
            Configuración
          </h2>
          <p style={{ color: "rgba(255,255,255,0.7)", fontFamily: 'system-ui, sans-serif', fontWeight: 500, fontSize: 26, lineHeight: 1.5, marginBottom: 20 }}>
            Personaliza cada aspecto: modo silencioso, notificaciones, horarios de corte, altura de cuchillas y define el área de operación.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {["Modo silencioso nocturno", "Programación de horarios", "Definición de área de corte"].map((item) => (
              <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#fff" }} />
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 18, fontFamily: 'system-ui, sans-serif', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: "50%", display: "flex", justifyContent: "center", opacity: phoneOpacity, transform: `translateX(${phoneX}px)` }}>
          <PhoneMockup>
            <div style={{ color: "#fff", fontSize: 16, fontWeight: 800, padding: "0 4px" }}>Configuración</div>
            {/* Toggle items */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, overflow: "hidden" }}>
              <div style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div>
                  <div style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Modo Silencioso</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>Cortes nocturnos</div>
                </div>
                <div style={{ width: 36, height: 20, borderRadius: 10, backgroundColor: toggleOn ? JD_GREEN : "rgba(255,255,255,0.2)", position: "relative" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#fff", position: "absolute", top: 2, left: toggleOn ? 18 : 2, transition: "left 0.2s" }} />
                </div>
              </div>
              <div style={{ padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>Notificaciones</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>Alertas de ruta</div>
                </div>
                <div style={{ width: 36, height: 20, borderRadius: 10, backgroundColor: JD_GREEN, position: "relative" }}>
                  <div style={{ width: 16, height: 16, borderRadius: "50%", backgroundColor: "#fff", position: "absolute", top: 2, left: 18 }} />
                </div>
              </div>
            </div>
            {/* Schedule */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Horario de corte</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>Programado</span>
                <span style={{ color: JD_YELLOW, fontSize: 18, fontWeight: 800 }}>08:30</span>
              </div>
            </div>
            {/* Height */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Altura de corte</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 11 }}>Actual</span>
                <span style={{ color: "#fff", fontSize: 16, fontWeight: 800 }}>50 mm</span>
              </div>
            </div>
            {/* Grid area */}
            <div style={{ backgroundColor: "#2a2a2e", borderRadius: 16, padding: 14 }}>
              <div style={{ color: "#fff", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>Área de corte</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 3 }}>
                {Array.from({ length: 32 }).map((_, i) => (
                  <div key={i} style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: i < 20 ? "rgba(54,124,43,0.6)" : "rgba(255,255,255,0.05)" }} />
                ))}
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </AbsoluteFill>
  );
};
