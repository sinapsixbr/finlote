import { useQuery } from "@tanstack/react-query";
import LoteInfoCard from "@/components/LoteInfoCard";
import PaymentSummaryCard from "@/components/PaymentSummaryCard";
import PaymentTimeline from "@/components/PaymentTimeline";
import { format } from "date-fns";

export default function ClienteDashboard() {
  const { data: vendas = [], isLoading: vendasLoading } = useQuery<any[]>({
    queryKey: ["/api/cliente/vendas"],
  });

  const venda = vendas[0]; // Primeira venda do cliente

  const { data: loteInfo, isLoading: loteLoading } = useQuery<any>({
    queryKey: ["/api/cliente/lote", venda?.id],
    enabled: !!venda?.id,
  });

  const { data: parcelas = [], isLoading: parcelasLoading } = useQuery<any[]>({
    queryKey: ["/api/cliente/parcelas", venda?.id],
    enabled: !!venda?.id,
  });

  const formatCurrency = (value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(numValue);
  };

  const formatDate = (date: string | Date) => {
    return format(new Date(date), 'dd/MM/yyyy');
  };

  const getPaymentStatus = (parcela: any) => {
    if (parcela.dataPagamento) return 'pago';
    const vencimento = new Date(parcela.dataVencimento);
    if (vencimento < new Date()) return 'vencido';
    return 'pendente';
  };

  const parcelasPagas = parcelas.filter((p: any) => p.dataPagamento).length;
  const valorPago = parcelas
    .filter((p: any) => p.dataPagamento)
    .reduce((acc: number, p: any) => acc + parseFloat(p.valor), 0);

  const proximasParcelas = parcelas
    .filter((p: any) => !p.dataPagamento)
    .sort((a: any, b: any) => new Date(a.dataVencimento).getTime() - new Date(b.dataVencimento).getTime());

  const proximoVencimento = proximasParcelas[0] ? formatDate(proximasParcelas[0].dataVencimento) : undefined;

  const payments = parcelas.map((parcela: any) => ({
    id: parcela.id,
    parcela: parcela.numeroParcela,
    valor: formatCurrency(parcela.valor),
    vencimento: formatDate(parcela.dataVencimento),
    status: getPaymentStatus(parcela) as "pago" | "pendente" | "vencido",
    dataPagamento: parcela.dataPagamento ? formatDate(parcela.dataPagamento) : undefined,
  }));

  if (vendasLoading || loteLoading || parcelasLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  if (!venda) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Meu Lote</h1>
          <p className="text-muted-foreground mt-1">Acompanhe suas informações e pagamentos</p>
        </div>
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">Você ainda não possui nenhum lote cadastrado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Meu Lote</h1>
        <p className="text-muted-foreground mt-1">Acompanhe suas informações e pagamentos</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <LoteInfoCard
            numero={loteInfo?.lote?.numero || ""}
            empreendimento={loteInfo?.empreendimento?.nome || ""}
            area={`${loteInfo?.lote?.area || 0}m²`}
            preco={formatCurrency(venda.valorTotal)}
            dataCompra={formatDate(venda.dataVenda)}
            endereco={`${loteInfo?.empreendimento?.endereco || ""}, ${loteInfo?.empreendimento?.cidade || ""} - ${loteInfo?.empreendimento?.estado || ""}`}
          />
          <PaymentSummaryCard
            totalParcelas={venda.numeroParcelas}
            parcelasPagas={parcelasPagas}
            valorTotal={formatCurrency(venda.valorTotal)}
            valorPago={formatCurrency(valorPago)}
            proximoVencimento={proximoVencimento}
          />
        </div>
        <PaymentTimeline
          payments={payments}
          onDownloadBoleto={(id) => console.log('Download boleto', id)}
        />
      </div>
    </div>
  );
}
