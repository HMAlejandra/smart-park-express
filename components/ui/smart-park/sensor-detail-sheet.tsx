import { SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { LucideBattery, LucideActivity, LucideWifi, LucideThermometer } from "lucide-react";

interface Slot {
  id: string;
  zone: string;
  battery: number;
  status: string;
}

export const SensorDetailSheet = ({ slot }: { slot: Slot }) => (
  <SheetContent className="sm:max-w-md glass-card border-l-4 border-l-primary">
    <SheetHeader>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
          <LucideActivity className="w-5 h-5 text-white" />
        </div>
        <div>
          <SheetTitle className="text-foreground">Sensor {slot.id}</SheetTitle>
          <SheetDescription>Zona {slot.zone}</SheetDescription>
        </div>
      </div>
    </SheetHeader>

    <div className="mt-6 space-y-6">
      {/* Estado del Sensor */}
      <div className="p-4 rounded-xl glass-card border border-border/50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-foreground">Estado Actual</span>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${
            slot.status === 'available' 
              ? 'bg-accent/20 text-accent' 
              : slot.status === 'occupied' 
              ? 'bg-secondary/20 text-secondary' 
              : 'bg-destructive/20 text-destructive'
          }`}>
            {slot.status === 'available' ? 'Disponible' : slot.status === 'occupied' ? 'Ocupado' : 'Mantenimiento'}
          </span>
        </div>
      </div>

      {/* Batería */}
      <div className="p-4 rounded-xl glass-card border border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <LucideBattery className="w-4 h-4 text-accent" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-foreground">Energía</span>
              <span className="text-sm font-mono font-bold text-accent">{slot.battery}%</span>
            </div>
            <Progress value={slot.battery} className="h-2" />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          {slot.battery > 70 ? 'Nivel óptimo' : slot.battery > 40 ? 'Nivel moderado' : 'Requiere atención'}
        </p>
      </div>

      {/* Conectividad */}
      <div className="p-4 rounded-xl glass-card border border-border/50">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <LucideWifi className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1">
            <span className="text-sm font-semibold text-foreground">Señal</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[92%]" />
              </div>
              <span className="text-xs text-muted-foreground font-medium">92%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Temperatura */}
      <div className="p-4 rounded-xl glass-card border border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center">
            <LucideThermometer className="w-4 h-4 text-secondary" />
          </div>
          <div>
            <span className="text-sm font-semibold text-foreground">Temperatura</span>
            <p className="text-xs text-muted-foreground mt-1">24°C - Normal</p>
          </div>
        </div>
      </div>

      <Separator className="bg-border/50" />

      {/* Historial */}
      <div>
        <h4 className="text-sm font-semibold text-foreground mb-4">Historial Reciente</h4>
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-accent mt-1.5" />
            <div className="flex-1">
              <p className="text-sm text-foreground font-medium">Detección de vehículo</p>
              <p className="text-xs text-muted-foreground">Hace 10 minutos</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
            <div className="flex-1">
              <p className="text-sm text-foreground font-medium">Calibración automática</p>
              <p className="text-xs text-muted-foreground">Hace 2 horas</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-muted mt-1.5" />
            <div className="flex-1">
              <p className="text-sm text-foreground font-medium">Sincronización completada</p>
              <p className="text-xs text-muted-foreground">Hace 5 horas</p>
            </div>
          </div>
        </div>
      </div>

      <Button className="w-full gradient-primary text-white hover:opacity-90 transition-opacity">
        Reiniciar Sensor
      </Button>
    </div>
  </SheetContent>
);
