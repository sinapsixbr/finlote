import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Building2, 
  FileText, 
  Settings,
  MapPin,
  Users,
  CreditCard,
  File,
  ShoppingCart,
  LogOut
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type UserRole = "admin" | "loteadora" | "cliente";

interface AppSidebarProps {
  role: UserRole;
  userName?: string;
  currentPath?: string;
}

const menuItems = {
  admin: [
    { title: "Dashboard", icon: LayoutDashboard, url: "/admin" },
    { title: "Loteadoras", icon: Building2, url: "/admin/loteadoras" },
    { title: "Relatórios", icon: FileText, url: "/admin/relatorios" },
    { title: "Configurações", icon: Settings, url: "/admin/config" },
  ],
  loteadora: [
    { title: "Dashboard", icon: LayoutDashboard, url: "/loteadora" },
    { title: "Empreendimentos", icon: MapPin, url: "/loteadora/empreendimentos" },
    { title: "Lotes", icon: MapPin, url: "/loteadora/lotes" },
    { title: "Vendas", icon: ShoppingCart, url: "/loteadora/vendas" },
    { title: "Contratos", icon: File, url: "/loteadora/contratos" },
    { title: "Cobranças", icon: CreditCard, url: "/loteadora/cobrancas" },
    { title: "Clientes", icon: Users, url: "/loteadora/clientes" },
  ],
  cliente: [
    { title: "Meu Lote", icon: MapPin, url: "/cliente" },
    { title: "Pagamentos", icon: CreditCard, url: "/cliente/pagamentos" },
    { title: "Meus Dados", icon: Users, url: "/cliente/dados" },
  ],
};

export default function AppSidebar({ role, userName = "Usuário", currentPath = "/" }: AppSidebarProps) {
  const items = menuItems[role];
  const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <Sidebar data-testid="sidebar">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <Building2 className="h-8 w-8 text-primary" />
          <div>
            <h2 className="font-bold text-lg">LoteSystem</h2>
            <p className="text-xs text-muted-foreground">
              {role === "admin" ? "Admin" : role === "loteadora" ? "Loteadora" : "Cliente"}
            </p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild
                    isActive={currentPath === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 p-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{userName}</p>
            <p className="text-xs text-muted-foreground truncate">{role}</p>
          </div>
          <LogOut className="h-4 w-4 text-muted-foreground cursor-pointer hover-elevate" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
