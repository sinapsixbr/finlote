import PaymentSummaryCard from '../PaymentSummaryCard';

export default function PaymentSummaryCardExample() {
  return (
    <PaymentSummaryCard
      totalParcelas={36}
      parcelasPagas={12}
      valorTotal="R$ 85.000,00"
      valorPago="R$ 28.333,33"
      proximoVencimento="05/03/2025"
    />
  );
}
