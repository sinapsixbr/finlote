import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Building2, User } from "lucide-react";

interface PortalSelectorProps {
  onSelectPortal: (portal: "admin" | "loteadora" | "cliente") => void;
}

export default function PortalSelector({ onSelectPortal }: PortalSelectorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-5xl space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Building2 className="h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold">LoteSystem</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Sistema de Gestão de Loteamentos
          </p>
          <p className="text-sm text-muted-foreground">
            Selecione o portal de acesso
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="hover-elevate" data-testid="card-portal-admin">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Administrador</CardTitle>
              <CardDescription>
                Gestão completa do sistema e loteadoras
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                onClick={() => onSelectPortal("admin")}
                data-testid="button-select-admin"
              >
                Acessar Portal Admin
              </Button>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Gerenciar loteadoras</li>
                <li>• Visualizar relatórios</li>
                <li>• Configurações do sistema</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-portal-loteadora">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Loteadora</CardTitle>
              <CardDescription>
                Gestão de empreendimentos e vendas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                onClick={() => onSelectPortal("loteadora")}
                data-testid="button-select-loteadora"
              >
                Acessar Portal Loteadora
              </Button>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Gerenciar lotes</li>
                <li>• Controlar vendas</li>
                <li>• Emitir cobranças</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover-elevate" data-testid="card-portal-cliente">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Cliente</CardTitle>
              <CardDescription>
                Acompanhe seu lote e pagamentos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                className="w-full" 
                onClick={() => onSelectPortal("cliente")}
                data-testid="button-select-cliente"
              >
                Acessar Portal Cliente
              </Button>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Ver informações do lote</li>
                <li>• Baixar boletos</li>
                <li>• Histórico de pagamentos</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
