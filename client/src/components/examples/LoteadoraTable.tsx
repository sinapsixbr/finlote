import LoteadoraTable from '../LoteadoraTable';

export default function LoteadoraTableExample() {
  const mockLoteadoras = [
    { id: "1", nome: "Construtora Horizonte", cnpj: "12.345.678/0001-90", empreendimentos: 5, vendas: 124, status: "ativa" as const },
    { id: "2", nome: "Urbanizadora Central", cnpj: "98.765.432/0001-10", empreendimentos: 3, vendas: 87, status: "ativa" as const },
    { id: "3", nome: "Imobiliária Progresso", cnpj: "45.678.901/0001-23", empreendimentos: 2, vendas: 45, status: "inativa" as const },
  ];

  return (
    <LoteadoraTable
      loteadoras={mockLoteadoras}
      onView={(id) => console.log('Visualizar loteadora', id)}
      onEdit={(id) => console.log('Editar loteadora', id)}
      onDelete={(id) => console.log('Excluir loteadora', id)}
    />
  );
}
