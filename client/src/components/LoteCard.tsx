import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Maximize2 } from "lucide-react";

interface LoteCardProps {
  id: string;
  numero: string;
  area: string;
  preco: string;
  status: "disponivel" | "reservado" | "vendido";
  empreendimento: string;
  onViewDetails?: () => void;
}

const statusConfig = {
  disponivel: { label: "Disponível", variant: "default" as const },
  reservado: { label: "Reservado", variant: "secondary" as const },
  vendido: { label: "Vendido", variant: "outline" as const },
};

export default function LoteCard({ id, numero, area, preco, status, empreendimento, onViewDetails }: LoteCardProps) {
  const statusInfo = statusConfig[status];

  return (
    <Card className="hover-elevate" data-testid={`card-lote-${id}`}>
      <CardHeader className="space-y-0 pb-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold" data-testid={`text-lote-numero-${id}`}>Lote {numero}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <MapPin className="h-3 w-3" />
              {empreendimento}
            </p>
          </div>
          <Badge variant={statusInfo.variant} data-testid={`badge-status-${id}`}>
            {statusInfo.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Área</p>
            <p className="font-medium flex items-center gap-1">
              <Maximize2 className="h-3 w-3" />
              {area}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Preço</p>
            <p className="font-mono font-semibold text-lg" data-testid={`text-preco-${id}`}>{preco}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={onViewDetails}
          data-testid={`button-detalhes-${id}`}
        >
          Ver Detalhes
        </Button>
      </CardFooter>
    </Card>
  );
}
