import { useState, useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import PortalSelector from "@/pages/PortalSelector";
import AdminDashboard from "@/pages/AdminDashboard";
import LoteadoraDashboard from "@/pages/LoteadoraDashboard";
import ClienteDashboard from "@/pages/ClienteDashboard";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

type Portal = "admin" | "loteadora" | "cliente" | null;

function AppContent() {
  const [selectedPortal, setSelectedPortal] = useState<Portal>(null);
  const { user, isLoading, isAuthenticated } = useAuth();

  // Define o portal automaticamente baseado no role do usuário
  useEffect(() => {
    if (user && !selectedPortal) {
      setSelectedPortal((user as any).role as Portal);
    }
  }, [user, selectedPortal]);

  const style = {
    "--sidebar-width": "16rem",
  };

  // Página de login quando não autenticado
  if (!isLoading && !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">Sistema de Gestão de Loteamentos</h1>
          <p className="text-muted-foreground">Faça login para acessar o sistema</p>
          <Button size="lg" asChild>
            <a href="/api/login">Entrar com Replit</a>
          </Button>
        </div>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  // Seletor de portal para desenvolvimento/demonstração
  if (!selectedPortal) {
    return <PortalSelector onSelectPortal={setSelectedPortal} />;
  }

  const userInfo = user as any;
  const userNames = {
    admin: userInfo?.firstName ? `${userInfo.firstName} ${userInfo.lastName || ''}` : "Admin Sistema",
    loteadora: userInfo?.firstName ? `${userInfo.firstName} ${userInfo.lastName || ''}` : "Loteadora",
    cliente: userInfo?.firstName ? `${userInfo.firstName} ${userInfo.lastName || ''}` : "Cliente",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          role={selectedPortal} 
          userName={userNames[selectedPortal]}
          currentPath={`/${selectedPortal}`}
        />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <div className="max-w-7xl mx-auto p-6">
              {selectedPortal === "admin" && <AdminDashboard />}
              {selectedPortal === "loteadora" && <LoteadoraDashboard />}
              {selectedPortal === "cliente" && <ClienteDashboard />}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
