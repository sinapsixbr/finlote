import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Maximize2, DollarSign, Calendar } from "lucide-react";

interface LoteInfoCardProps {
  numero: string;
  empreendimento: string;
  area: string;
  preco: string;
  dataCompra: string;
  endereco: string;
}

export default function LoteInfoCard({ numero, empreendimento, area, preco, dataCompra, endereco }: LoteInfoCardProps) {
  return (
    <Card data-testid="card-lote-info">
      <CardHeader>
        <CardTitle>Informações do Lote</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Empreendimento</p>
              <p className="font-semibold" data-testid="text-empreendimento">{empreendimento}</p>
              <p className="text-sm text-muted-foreground mt-1">{endereco}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Maximize2 className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Lote Nº / Área</p>
              <p className="font-semibold" data-testid="text-lote-numero">{numero}</p>
              <p className="text-sm" data-testid="text-area">{area}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Valor Total</p>
              <p className="font-mono font-bold text-lg" data-testid="text-preco">{preco}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Data da Compra</p>
              <p className="font-medium" data-testid="text-data-compra">{dataCompra}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
