import PaymentTimeline from '../PaymentTimeline';

export default function PaymentTimelineExample() {
  const mockPayments = [
    { id: "1", parcela: 1, valor: "R$ 2.850,00", vencimento: "05/01/2025", status: "pago" as const, dataPagamento: "03/01/2025" },
    { id: "2", parcela: 2, valor: "R$ 2.850,00", vencimento: "05/02/2025", status: "pago" as const, dataPagamento: "04/02/2025" },
    { id: "3", parcela: 3, valor: "R$ 2.850,00", vencimento: "05/03/2025", status: "pendente" as const },
    { id: "4", parcela: 4, valor: "R$ 2.850,00", vencimento: "05/04/2025", status: "pendente" as const },
  ];

  return (
    <PaymentTimeline
      payments={mockPayments}
      onDownloadBoleto={(id) => console.log('Download boleto', id)}
    />
  );
}
