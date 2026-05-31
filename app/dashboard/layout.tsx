import DashboardBottomNav from "@/app/components/DashboardBottomNav";
import type { Metadata } from "next";
import { ShieldCheck, Bell, RefreshCw, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard | Z370r",
  description: "Panel de control de la podadora Z370r",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans">
      
      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-3xl mx-auto p-4 pb-24">
        {children}
      </main>

      <DashboardBottomNav />
    </div>
  );
}
