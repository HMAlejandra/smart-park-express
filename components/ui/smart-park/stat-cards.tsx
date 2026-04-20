import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Car, Leaf, AlertTriangle, TrendingUp } from "lucide-react";

export const StatCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {/* Disponibilidad */}
    <Card className="border-none glass-card border border-primary/20 hover:border-primary/40 transition-all group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-primary px-3 py-1 rounded-full bg-primary/10">LIVE</span>
        </div>
        <CardTitle className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Disponibilidad</CardTitle>
        <div className="text-5xl font-black text-foreground mt-2">84<span className="text-2xl text-primary">%</span></div>
      </CardHeader>
      <CardContent>
        <Progress value={84} className="h-2 bg-muted" />
        <p className="text-xs text-muted-foreground mt-3">210 de 250 plazas libres</p>
      </CardContent>
    </Card>

    {/* Impacto Ambiental */}
    <Card className="border-none glass-card border border-accent/20 hover:border-accent/40 transition-all group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl gradient-success flex items-center justify-center group-hover:scale-110 transition-transform">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-accent px-3 py-1 rounded-full bg-accent/10">ECO</span>
        </div>
        <CardTitle className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Ahorro CO₂</CardTitle>
        <div className="text-5xl font-black text-foreground mt-2">12.5<span className="text-2xl text-accent">kg</span></div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-accent text-sm font-medium">
          <TrendingUp className="w-4 h-4" />
          <span>+18% vs ayer</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Impacto positivo hoy</p>
      </CardContent>
    </Card>

    {/* Alertas */}
    <Card className="border-none glass-card border border-destructive/20 hover:border-destructive/40 transition-all group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl gradient-warning flex items-center justify-center group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-destructive px-3 py-1 rounded-full bg-destructive/10">ALERT</span>
        </div>
        <CardTitle className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Alertas Activas</CardTitle>
        <div className="text-5xl font-black text-foreground mt-2">02</div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">Sensores requieren mantenimiento</p>
      </CardContent>
    </Card>

    {/* Eficiencia */}
    <Card className="border-none glass-card border border-secondary/20 hover:border-secondary/40 transition-all group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center group-hover:scale-110 transition-transform">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-semibold text-secondary px-3 py-1 rounded-full bg-secondary/10">STATS</span>
        </div>
        <CardTitle className="text-muted-foreground text-xs uppercase tracking-wider font-semibold">Eficiencia</CardTitle>
        <div className="text-5xl font-black text-foreground mt-2">96<span className="text-2xl text-secondary">%</span></div>
      </CardHeader>
      <CardContent>
        <Progress value={96} className="h-2 bg-muted" />
        <p className="text-xs text-muted-foreground mt-3">Operación óptima del sistema</p>
      </CardContent>
    </Card>
  </div>
);