import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { SensorDetailSheet } from "./sensor-detail-sheet";
import { LucideActivity } from "lucide-react";

interface Slot {
  id: string;
  zone: string;
  status: "available" | "occupied" | "maintenance";
  lastUpdate: string;
  battery: number;
}

const mockSlots: Slot[] = [
  { id: "A1", zone: "Norte", status: "available", lastUpdate: "2 mins ago", battery: 94 },
  { id: "A2", zone: "Norte", status: "occupied", lastUpdate: "10 mins ago", battery: 87 },
  { id: "B1", zone: "Sur", status: "maintenance", lastUpdate: "1 hour ago", battery: 45 },
  { id: "B2", zone: "Sur", status: "available", lastUpdate: "5 mins ago", battery: 92 },
  { id: "C1", zone: "Este", status: "occupied", lastUpdate: "15 mins ago", battery: 78 },
  { id: "C2", zone: "Este", status: "available", lastUpdate: "3 mins ago", battery: 91 },
  { id: "D1", zone: "Oeste", status: "occupied", lastUpdate: "20 mins ago", battery: 82 },
  { id: "D2", zone: "Oeste", status: "available", lastUpdate: "1 min ago", battery: 96 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "available":
      return "bg-accent/10 text-accent border-accent/20";
    case "occupied":
      return "bg-secondary/10 text-secondary border-secondary/20";
    case "maintenance":
      return "bg-destructive/10 text-destructive border-destructive/20";
    default:
      return "";
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case "available":
      return "Disponible";
    case "occupied":
      return "Ocupado";
    case "maintenance":
      return "Mantenimiento";
    default:
      return status;
  }
};

export const SlotsTable = () => (
  <Card className="border-none glass-card border border-border/50">
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
          <LucideActivity className="w-5 h-5 text-white" />
        </div>
        <div>
          <CardTitle className="text-foreground">Monitoreo de Sensores</CardTitle>
          <p className="text-xs text-muted-foreground mt-1">Telemetría en tiempo real</p>
        </div>
      </div>
    </CardHeader>
    <CardContent>
      <ScrollArea className="h-[450px] pr-4">
        <Table>
          <TableHeader>
            <TableRow className="border-border/50 hover:bg-transparent">
              <TableHead className="text-muted-foreground font-semibold">ID Plaza</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Zona</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Estado</TableHead>
              <TableHead className="text-muted-foreground font-semibold">Batería</TableHead>
              <TableHead className="text-right text-muted-foreground font-semibold">Última Actividad</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockSlots.map((slot) => (
              <Sheet key={slot.id}>
                <SheetTrigger asChild>
                  <TableRow className="border-border/30 hover:bg-card/50 transition-all cursor-pointer group">
                    <TableCell className="font-mono font-bold text-primary group-hover:text-secondary transition-colors">
                      {slot.id}
                    </TableCell>
                    <TableCell className="text-foreground">{slot.zone}</TableCell>
                    <TableCell>
                      <Badge className={`${getStatusColor(slot.status)} border font-medium`}>
                        {getStatusLabel(slot.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${slot.battery > 70 ? 'bg-accent' : slot.battery > 40 ? 'bg-yellow-500' : 'bg-destructive'}`}
                            style={{ width: `${slot.battery}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground font-medium">{slot.battery}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground">
                      {slot.lastUpdate}
                    </TableCell>
                  </TableRow>
                </SheetTrigger>
                <SensorDetailSheet slot={slot} />
              </Sheet>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </CardContent>
  </Card>
);
