import { useQuery } from "@tanstack/react-query";
import { Building2, TrendingUp, DollarSign, Users } from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import LoteadoraTable from "@/components/LoteadoraTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export default function AdminDashboard() {
  const { toast } = useToast();

  const { data: stats, isLoading: statsLoading } = useQuery<any>({
    queryKey: ["/api/admin/stats"],
  });

  const { data: loteadoras = [], isLoading: loteadorasLoading } = useQuery<any[]>({
    queryKey: ["/api/admin/loteadoras"],
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleNewLoteadora = () => {
    toast({
      title: "Funcionalidade em desenvolvimento",
      description: "Em breve você poderá cadastrar novas loteadoras.",
    });
  };

  if (statsLoading || loteadorasLoading) {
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
          <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
          <p className="text-muted-foreground mt-1">Visão geral do sistema</p>
        </div>
        <Button onClick={handleNewLoteadora} data-testid="button-nova-loteadora">
          <Plus className="h-4 w-4 mr-2" />
          Nova Loteadora
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Total de Loteadoras"
          value={stats?.total_loteadoras || "0"}
          icon={Building2}
        />
        <DashboardCard
          title="Empreendimentos Ativos"
          value={stats?.total_empreendimentos || "0"}
          icon={TrendingUp}
        />
        <DashboardCard
          title="Vendas no Mês"
          value={stats?.vendas_mes || "0"}
          icon={Users}
        />
        <DashboardCard
          title="Receita Total"
          value={formatCurrency(parseFloat(stats?.receita_total || "0"))}
          icon={DollarSign}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h2 className="text-xl font-semibold">Loteadoras Cadastradas</h2>
        </div>
        <LoteadoraTable
          loteadoras={loteadoras}
          onView={(id) => console.log('Visualizar loteadora', id)}
          onEdit={(id) => console.log('Editar loteadora', id)}
          onDelete={(id) => console.log('Excluir loteadora', id)}
        />
      </div>
    </div>
  );
}
