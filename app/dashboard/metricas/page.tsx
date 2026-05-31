"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

export default function MetricasPage() {
  const consumoDiarioData = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [
      {
        label: "Consumo por dia (kWh)",
        data: [2.3, 2.8, 2.1, 3.0, 2.6, 3.4, 2.9],
        borderColor: "#FFDE00",
        backgroundColor: "rgba(255, 222, 0, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const alturaPastoData = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [
      {
        label: "Altura de pasto por dia (cm)",
        data: [5.2, 5.0, 4.7, 4.9, 5.1, 4.8, 4.6],
        borderColor: "#367C2B",
        backgroundColor: "rgba(54, 124, 43, 0.2)",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const humedadSueloData = {
    labels: ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"],
    datasets: [
      {
        label: "Humedad del suelo por dia (%)",
        data: [58, 60, 55, 62, 64, 59, 57],
        borderColor: "#38BDF8",
        backgroundColor: "rgba(56, 189, 248, 0.18)",
        tension: 0.35,
        fill: true,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: { color: "#ffffff" },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: "rgba(255, 255, 255, 0.6)" },
        grid: { color: "rgba(255, 255, 255, 0.05)" },
      },
      y: {
        ticks: { color: "rgba(255, 255, 255, 0.6)" },
        grid: { color: "rgba(255, 255, 255, 0.05)" },
      },
    },
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-white">
          Métricas de Rendimiento
        </h1>
      </div>

      {/* Chart 1: Consumo diario */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <h3 className="text-white/80 font-medium mb-4">Consumo por dia</h3>
        <div className="w-full aspect-[4/3] md:aspect-video">
          <Line options={lineChartOptions} data={consumoDiarioData} />
        </div>
      </div>

      {/* Chart 2: Altura de pasto */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <h3 className="text-white/80 font-medium mb-4">
          Altura de pasto por dia
        </h3>
        <div className="w-full aspect-[4/3] md:aspect-video">
          <Line options={lineChartOptions} data={alturaPastoData} />
        </div>
      </div>

      {/* Chart 3: Humedad del suelo */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
        <h3 className="text-white/80 font-medium mb-4">
          Humedad del suelo por dia
        </h3>
        <div className="w-full aspect-[4/3] md:aspect-video">
          <Line options={lineChartOptions} data={humedadSueloData} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
          <h3 className="text-white font-semibold">Pasto</h3>
          <p className="text-white/60 text-sm">Altura promedio: 4.8 cm</p>
        </div>
        <div className="bg-[#1c1c1e] rounded-3xl p-5 shadow-lg border border-white/5">
          <h3 className="text-white font-semibold">Humedad</h3>
          <p className="text-white/60 text-sm">Suelo: 62%</p>
        </div>
      </div>
    </div>
  );
}
