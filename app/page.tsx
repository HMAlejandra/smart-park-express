"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCards } from "@/components/ui/smart-park/stat-cards";
import { SlotsTable } from "@/components/ui/smart-park/slots-table";
import { LucideCar, LucideLayoutDashboard, LucideActivity, LucideSettings, LucideBarChart3 } from "lucide-react";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-72 border-r border-border/50 p-6 flex flex-col gap-8 glass-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <LucideCar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">SmartPark</h1>
            <p className="text-xs text-muted-foreground">Control Center</p>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl gradient-primary text-white font-medium cursor-pointer transition-all hover:scale-105">
            <LucideLayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-card/50 cursor-pointer transition-all">
            <LucideActivity className="w-5 h-5" />
            <span>Monitoreo</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-card/50 cursor-pointer transition-all">
            <LucideBarChart3 className="w-5 h-5" />
            <span>Reportes</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-card/50 cursor-pointer transition-all">
            <LucideSettings className="w-5 h-5" />
            <span>Configuración</span>
          </div>
        </nav>

        <div className="p-4 rounded-xl glass-card border border-primary/20">
          <p className="text-xs text-muted-foreground mb-2">Sistema</p>
          <p className="text-sm font-semibold text-foreground">v2.0.1 Stable</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-foreground mb-2">Centro de Control</h2>
          <p className="text-muted-foreground">Monitoreo en tiempo real de infraestructura inteligente</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="glass-card border border-border/50 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
              Vista General
            </TabsTrigger>
            <TabsTrigger value="zones" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
              Zonas
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
              Analíticas
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6">
            <StatCards />
            <SlotsTable />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}