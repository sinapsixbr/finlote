import { useQuery } from "@tanstack/react-query";
import { MapPin, TrendingUp, DollarSign, Users } from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import LoteCard from "@/components/LoteCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoteadoraDashboard() {
  const { toast } = useToast();

  const { data: stats, isLoading: statsLoading } = useQuery<any>({
    queryKey: ["/api/loteadora/stats"],
  });

  const { data: lotes = [], isLoading: lotesLoading } = useQuery<any[]>({
    queryKey: ["/api/loteadora/lotes"],
  });

  const formatCurrency = (value: number | string) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(numValue);
  };

  const handleNewLote = () => {
    toast({
      title: "Funcionalidade em desenvolvimento",
      description: "Em breve você poderá cadastrar novos lotes.",
    });
  };

  if (statsLoading || lotesLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard da Loteadora</h1>
          <p className="text-muted-foreground mt-1">Gerencie seus empreendimentos e lotes</p>
        </div>
        <Button onClick={handleNewLote} data-testid="button-novo-lote">
          <Plus className="h-4 w-4 mr-2" />
          Novo Lote
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Empreendimentos"
          value={stats?.total_empreendimentos || "0"}
          icon={MapPin}
        />
        <DashboardCard
          title="Lotes Disponíveis"
          value={stats?.lotes_disponiveis || "0"}
          icon={TrendingUp}
        />
        <DashboardCard
          title="Vendas no Mês"
          value={stats?.vendas_mes || "0"}
          icon={Users}
        />
        <DashboardCard
          title="Receita Mensal"
          value={formatCurrency(parseFloat(stats?.receita_mensal || "0"))}
          icon={DollarSign}
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Lotes Recentes</h2>
        {lotes.length === 0 ? (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground">Nenhum lote cadastrado ainda.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lotes.slice(0, 6).map((lote: any) => (
              <LoteCard
                key={lote.id}
                id={lote.id}
                numero={lote.numero}
                area={`${lote.area}m²`}
                preco={formatCurrency(lote.preco)}
                status={lote.status}
                empreendimento="Empreendimento"
                onViewDetails={() => console.log('Ver detalhes do lote', lote.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
