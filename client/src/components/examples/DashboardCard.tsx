import DashboardCard from '../DashboardCard';
import { Building2 } from 'lucide-react';

export default function DashboardCardExample() {
  return (
    <DashboardCard
      title="Total de Loteadoras"
      value="24"
      icon={Building2}
      change={{ value: "12%", positive: true }}
    />
  );
}
