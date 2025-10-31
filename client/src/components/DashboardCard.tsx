import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  change?: {
    value: string;
    positive: boolean;
  };
  className?: string;
}

export default function DashboardCard({ title, value, icon: Icon, change, className }: DashboardCardProps) {
  return (
    <Card className={className} data-testid={`card-dashboard-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono" data-testid={`text-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </div>
        {change && (
          <p className="text-xs text-muted-foreground mt-1">
            <span className={change.positive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
              {change.positive ? "+" : ""}{change.value}
            </span>
            {" desde o mês passado"}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
