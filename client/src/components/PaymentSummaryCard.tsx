import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Clock } from "lucide-react";

interface PaymentSummaryCardProps {
  totalParcelas: number;
  parcelasPagas: number;
  valorTotal: string;
  valorPago: string;
  proximoVencimento?: string;
}

export default function PaymentSummaryCard({ 
  totalParcelas, 
  parcelasPagas, 
  valorTotal, 
  valorPago,
  proximoVencimento 
}: PaymentSummaryCardProps) {
  const percentual = Math.round((parcelasPagas / totalParcelas) * 100);

  return (
    <Card data-testid="card-payment-summary">
      <CardHeader>
        <CardTitle>Resumo de Pagamentos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span className="text-sm text-muted-foreground">Parcelas Pagas</span>
            </div>
            <span className="font-mono font-bold" data-testid="text-parcelas-pagas">
              {parcelasPagas}/{totalParcelas}
            </span>
          </div>

          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all"
              style={{ width: `${percentual}%` }}
              data-testid="progress-bar"
            />
          </div>

          <div className="pt-2 space-y-2 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Valor Total</span>
              <span className="font-mono font-semibold" data-testid="text-valor-total">{valorTotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Valor Pago</span>
              <span className="font-mono font-semibold text-green-600 dark:text-green-400" data-testid="text-valor-pago">
                {valorPago}
              </span>
            </div>
          </div>

          {proximoVencimento && (
            <div className="flex items-center gap-2 pt-2 border-t">
              <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-sm text-muted-foreground">Próximo vencimento:</span>
              <span className="font-medium text-sm" data-testid="text-proximo-vencimento">{proximoVencimento}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
