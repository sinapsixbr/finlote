import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, CheckCircle2, Clock, XCircle } from "lucide-react";

interface Payment {
  id: string;
  parcela: number;
  valor: string;
  vencimento: string;
  status: "pago" | "pendente" | "vencido";
  dataPagamento?: string;
}

interface PaymentTimelineProps {
  payments: Payment[];
  onDownloadBoleto?: (id: string) => void;
}

const statusConfig = {
  pago: { 
    label: "Pago", 
    icon: CheckCircle2, 
    color: "text-green-600 dark:text-green-400",
    variant: "default" as const
  },
  pendente: { 
    label: "Pendente", 
    icon: Clock, 
    color: "text-yellow-600 dark:text-yellow-400",
    variant: "secondary" as const
  },
  vencido: { 
    label: "Vencido", 
    icon: XCircle, 
    color: "text-red-600 dark:text-red-400",
    variant: "destructive" as const
  },
};

export default function PaymentTimeline({ payments, onDownloadBoleto }: PaymentTimelineProps) {
  return (
    <Card data-testid="card-payment-timeline">
      <CardHeader>
        <CardTitle>Histórico de Pagamentos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {payments.map((payment, index) => {
            const config = statusConfig[payment.status];
            const Icon = config.icon;
            
            return (
              <div 
                key={payment.id} 
                className="flex items-start gap-4 pb-4 border-b last:border-b-0 last:pb-0"
                data-testid={`payment-item-${payment.id}`}
              >
                <div className={`mt-1 ${config.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="font-medium">Parcela {payment.parcela}</p>
                    <Badge variant={config.variant} data-testid={`badge-status-${payment.id}`}>
                      {config.label}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Vencimento: {payment.vencimento}
                  </p>
                  {payment.dataPagamento && (
                    <p className="text-sm text-muted-foreground">
                      Pago em: {payment.dataPagamento}
                    </p>
                  )}
                  <p className="font-mono font-semibold" data-testid={`text-valor-${payment.id}`}>
                    {payment.valor}
                  </p>
                </div>
                {payment.status !== "pago" && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onDownloadBoleto?.(payment.id)}
                    data-testid={`button-download-${payment.id}`}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Boleto
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
