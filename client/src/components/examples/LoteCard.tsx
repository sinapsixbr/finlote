import LoteCard from '../LoteCard';

export default function LoteCardExample() {
  return (
    <LoteCard
      id="1"
      numero="42"
      area="300m²"
      preco="R$ 85.000"
      status="disponivel"
      empreendimento="Jardim das Flores"
      onViewDetails={() => console.log('Ver detalhes do lote')}
    />
  );
}
