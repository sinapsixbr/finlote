import LoteInfoCard from '../LoteInfoCard';

export default function LoteInfoCardExample() {
  return (
    <LoteInfoCard
      numero="42"
      empreendimento="Jardim das Flores"
      area="300m²"
      preco="R$ 85.000,00"
      dataCompra="15/01/2025"
      endereco="Rua das Palmeiras, 1000 - Bairro Novo"
    />
  );
}
