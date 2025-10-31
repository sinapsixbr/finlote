import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Loteadora {
  id: string;
  nome: string;
  cnpj: string;
  empreendimentos: number;
  vendas: number;
  status: "ativa" | "inativa";
}

interface LoteadoraTableProps {
  loteadoras: Loteadora[];
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function LoteadoraTable({ loteadoras, onView, onEdit, onDelete }: LoteadoraTableProps) {
  return (
    <div className="border rounded-md" data-testid="table-loteadoras">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>CNPJ</TableHead>
            <TableHead className="text-center">Empreendimentos</TableHead>
            <TableHead className="text-center">Vendas</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loteadoras.map((loteadora) => (
            <TableRow key={loteadora.id} data-testid={`row-loteadora-${loteadora.id}`}>
              <TableCell className="font-medium" data-testid={`text-nome-${loteadora.id}`}>
                {loteadora.nome}
              </TableCell>
              <TableCell className="font-mono text-sm">{loteadora.cnpj}</TableCell>
              <TableCell className="text-center font-mono" data-testid={`text-empreendimentos-${loteadora.id}`}>
                {loteadora.empreendimentos}
              </TableCell>
              <TableCell className="text-center font-mono" data-testid={`text-vendas-${loteadora.id}`}>
                {loteadora.vendas}
              </TableCell>
              <TableCell>
                <Badge 
                  variant={loteadora.status === "ativa" ? "default" : "secondary"}
                  data-testid={`badge-status-${loteadora.id}`}
                >
                  {loteadora.status === "ativa" ? "Ativa" : "Inativa"}
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      data-testid={`button-menu-${loteadora.id}`}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onView?.(loteadora.id)}>
                      <Eye className="mr-2 h-4 w-4" />
                      Visualizar
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit?.(loteadora.id)}>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDelete?.(loteadora.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Excluir
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
