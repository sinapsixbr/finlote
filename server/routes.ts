import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, requireRole } from "./replitAuth";
import { 
  insertLoteadoraSchema, 
  insertEmpreendimentoSchema,
  insertLoteSchema,
  insertClienteSchema,
  insertVendaSchema,
  insertContratoSchema,
  insertParcelaSchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // ==============
  // AUTH ROUTES
  // ==============
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ==============
  // ADMIN ROUTES
  // ==============
  
  // Dashboard stats
  app.get('/api/admin/stats', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      const stats = await storage.getAdminStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Loteadoras CRUD
  app.get('/api/admin/loteadoras', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      const loteadoras = await storage.getAllLoteadoras();
      res.json(loteadoras);
    } catch (error) {
      console.error("Error fetching loteadoras:", error);
      res.status(500).json({ message: "Failed to fetch loteadoras" });
    }
  });

  app.get('/api/admin/loteadoras/:id', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      const loteadora = await storage.getLoteadora(req.params.id);
      if (!loteadora) {
        return res.status(404).json({ message: "Loteadora not found" });
      }
      res.json(loteadora);
    } catch (error) {
      console.error("Error fetching loteadora:", error);
      res.status(500).json({ message: "Failed to fetch loteadora" });
    }
  });

  app.post('/api/admin/loteadoras', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      const data = insertLoteadoraSchema.parse(req.body);
      const loteadora = await storage.createLoteadora(data);
      res.status(201).json(loteadora);
    } catch (error) {
      console.error("Error creating loteadora:", error);
      res.status(400).json({ message: "Failed to create loteadora" });
    }
  });

  app.put('/api/admin/loteadoras/:id', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      const data = insertLoteadoraSchema.partial().parse(req.body);
      const loteadora = await storage.updateLoteadora(req.params.id, data);
      res.json(loteadora);
    } catch (error) {
      console.error("Error updating loteadora:", error);
      res.status(400).json({ message: "Failed to update loteadora" });
    }
  });

  app.delete('/api/admin/loteadoras/:id', isAuthenticated, requireRole(['admin']), async (req, res) => {
    try {
      await storage.deleteLoteadora(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting loteadora:", error);
      res.status(500).json({ message: "Failed to delete loteadora" });
    }
  });

  // ==============
  // LOTEADORA ROUTES
  // ==============

  // Dashboard stats
  app.get('/api/loteadora/stats', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const stats = await storage.getLoteadoraStats(loteadoraId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching loteadora stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Empreendimentos CRUD
  app.get('/api/loteadora/empreendimentos', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const empreendimentos = await storage.getAllEmpreendimentos(loteadoraId);
      res.json(empreendimentos);
    } catch (error) {
      console.error("Error fetching empreendimentos:", error);
      res.status(500).json({ message: "Failed to fetch empreendimentos" });
    }
  });

  app.get('/api/loteadora/empreendimentos/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const empreendimento = await storage.getEmpreendimento(req.params.id, loteadoraId);
      if (!empreendimento) {
        return res.status(404).json({ message: "Empreendimento not found" });
      }
      res.json(empreendimento);
    } catch (error) {
      console.error("Error fetching empreendimento:", error);
      res.status(500).json({ message: "Failed to fetch empreendimento" });
    }
  });

  app.post('/api/loteadora/empreendimentos', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const data = insertEmpreendimentoSchema.parse({ ...req.body, loteadoraId });
      const empreendimento = await storage.createEmpreendimento(data);
      res.status(201).json(empreendimento);
    } catch (error) {
      console.error("Error creating empreendimento:", error);
      res.status(400).json({ message: "Failed to create empreendimento" });
    }
  });

  app.put('/api/loteadora/empreendimentos/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const { loteadoraId: _, ...sanitizedBody } = req.body; // Remove loteadoraId do body
      const data = insertEmpreendimentoSchema.partial().parse(sanitizedBody);
      const empreendimento = await storage.updateEmpreendimento(req.params.id, loteadoraId, data);
      res.json(empreendimento);
    } catch (error) {
      console.error("Error updating empreendimento:", error);
      res.status(400).json({ message: "Failed to update empreendimento" });
    }
  });

  app.delete('/api/loteadora/empreendimentos/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      await storage.deleteEmpreendimento(req.params.id, loteadoraId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting empreendimento:", error);
      res.status(500).json({ message: "Failed to delete empreendimento" });
    }
  });

  // Lotes CRUD
  app.get('/api/loteadora/lotes', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const empreendimentoId = req.query.empreendimentoId as string | undefined;
      
      const lotes = empreendimentoId 
        ? await storage.getAllLotesByEmpreendimento(empreendimentoId, loteadoraId)
        : await storage.getAllLotesByLoteadora(loteadoraId);
      
      res.json(lotes);
    } catch (error) {
      console.error("Error fetching lotes:", error);
      res.status(500).json({ message: "Failed to fetch lotes" });
    }
  });

  app.get('/api/loteadora/lotes/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const lote = await storage.getLote(req.params.id, loteadoraId);
      if (!lote) {
        return res.status(404).json({ message: "Lote not found" });
      }
      res.json(lote);
    } catch (error) {
      console.error("Error fetching lote:", error);
      res.status(500).json({ message: "Failed to fetch lote" });
    }
  });

  app.post('/api/loteadora/lotes', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const data = insertLoteSchema.parse(req.body);
      const lote = await storage.createLote(data, loteadoraId);
      res.status(201).json(lote);
    } catch (error) {
      console.error("Error creating lote:", error);
      res.status(400).json({ message: "Failed to create lote" });
    }
  });

  app.put('/api/loteadora/lotes/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const { empreendimentoId: _, ...sanitizedBody } = req.body; // Remove empreendimentoId do body
      const data = insertLoteSchema.partial().parse(sanitizedBody);
      const lote = await storage.updateLote(req.params.id, loteadoraId, data);
      res.json(lote);
    } catch (error) {
      console.error("Error updating lote:", error);
      res.status(400).json({ message: "Failed to update lote" });
    }
  });

  app.delete('/api/loteadora/lotes/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      await storage.deleteLote(req.params.id, loteadoraId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting lote:", error);
      res.status(500).json({ message: "Failed to delete lote" });
    }
  });

  // Clientes CRUD
  app.get('/api/loteadora/clientes', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const clientes = await storage.getAllClientes(loteadoraId);
      res.json(clientes);
    } catch (error) {
      console.error("Error fetching clientes:", error);
      res.status(500).json({ message: "Failed to fetch clientes" });
    }
  });

  app.get('/api/loteadora/clientes/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const cliente = await storage.getCliente(req.params.id, loteadoraId);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente not found" });
      }
      res.json(cliente);
    } catch (error) {
      console.error("Error fetching cliente:", error);
      res.status(500).json({ message: "Failed to fetch cliente" });
    }
  });

  app.post('/api/loteadora/clientes', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const data = insertClienteSchema.parse({ ...req.body, loteadoraId });
      const cliente = await storage.createCliente(data);
      res.status(201).json(cliente);
    } catch (error) {
      console.error("Error creating cliente:", error);
      res.status(400).json({ message: "Failed to create cliente" });
    }
  });

  app.put('/api/loteadora/clientes/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const { loteadoraId: _, ...sanitizedBody } = req.body; // Remove loteadoraId do body
      const data = insertClienteSchema.partial().parse(sanitizedBody);
      const cliente = await storage.updateCliente(req.params.id, loteadoraId, data);
      res.json(cliente);
    } catch (error) {
      console.error("Error updating cliente:", error);
      res.status(400).json({ message: "Failed to update cliente" });
    }
  });

  // Vendas CRUD
  app.get('/api/loteadora/vendas', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const vendas = await storage.getAllVendas(loteadoraId);
      res.json(vendas);
    } catch (error) {
      console.error("Error fetching vendas:", error);
      res.status(500).json({ message: "Failed to fetch vendas" });
    }
  });

  app.get('/api/loteadora/vendas/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const venda = await storage.getVenda(req.params.id, loteadoraId);
      if (!venda) {
        return res.status(404).json({ message: "Venda not found" });
      }
      res.json(venda);
    } catch (error) {
      console.error("Error fetching venda:", error);
      res.status(500).json({ message: "Failed to fetch venda" });
    }
  });

  app.post('/api/loteadora/vendas', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const data = insertVendaSchema.parse(req.body);
      const venda = await storage.createVenda(data, loteadoraId);
      
      // Criar parcelas automaticamente
      for (let i = 1; i <= data.numeroParcelas; i++) {
        const dataVencimento = new Date();
        dataVencimento.setMonth(dataVencimento.getMonth() + i);
        
        await storage.createParcela({
          vendaId: venda.id,
          numeroParcela: i,
          valor: data.valorParcela.toString(),
          dataVencimento,
          status: 'pendente',
        }, loteadoraId);
      }
      
      res.status(201).json(venda);
    } catch (error) {
      console.error("Error creating venda:", error);
      res.status(400).json({ message: "Failed to create venda" });
    }
  });

  // Contratos
  app.get('/api/loteadora/contratos/venda/:vendaId', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const contrato = await storage.getContratoByVenda(req.params.vendaId, loteadoraId);
      if (!contrato) {
        return res.status(404).json({ message: "Contrato not found" });
      }
      res.json(contrato);
    } catch (error) {
      console.error("Error fetching contrato:", error);
      res.status(500).json({ message: "Failed to fetch contrato" });
    }
  });

  app.post('/api/loteadora/contratos', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const data = insertContratoSchema.parse(req.body);
      const contrato = await storage.createContrato(data, loteadoraId);
      res.status(201).json(contrato);
    } catch (error) {
      console.error("Error creating contrato:", error);
      res.status(400).json({ message: "Failed to create contrato" });
    }
  });

  app.put('/api/loteadora/contratos/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const { vendaId: _, ...sanitizedBody } = req.body; // Remove vendaId do body
      const data = insertContratoSchema.partial().parse(sanitizedBody);
      const contrato = await storage.updateContrato(req.params.id, loteadoraId, data);
      res.json(contrato);
    } catch (error) {
      console.error("Error updating contrato:", error);
      res.status(400).json({ message: "Failed to update contrato" });
    }
  });

  // Parcelas
  app.get('/api/loteadora/parcelas/venda/:vendaId', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const parcelas = await storage.getParcelasByVenda(req.params.vendaId, loteadoraId);
      res.json(parcelas);
    } catch (error) {
      console.error("Error fetching parcelas:", error);
      res.status(500).json({ message: "Failed to fetch parcelas" });
    }
  });

  app.put('/api/loteadora/parcelas/:id', isAuthenticated, requireRole(['loteadora']), async (req: any, res) => {
    try {
      const loteadoraId = req.userInfo.loteadoraId;
      const { vendaId: _, ...sanitizedBody } = req.body; // Remove vendaId do body
      const data = insertParcelaSchema.partial().parse(sanitizedBody);
      const parcela = await storage.updateParcela(req.params.id, loteadoraId, data);
      res.json(parcela);
    } catch (error) {
      console.error("Error updating parcela:", error);
      res.status(400).json({ message: "Failed to update parcela" });
    }
  });

  // ==============
  // CLIENTE ROUTES
  // ==============

  // Obter informações do cliente logado
  app.get('/api/cliente/info', isAuthenticated, requireRole(['cliente']), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cliente = await storage.getClienteByUserId(userId);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente not found" });
      }
      res.json(cliente);
    } catch (error) {
      console.error("Error fetching cliente info:", error);
      res.status(500).json({ message: "Failed to fetch cliente info" });
    }
  });

  // Vendas do cliente
  app.get('/api/cliente/vendas', isAuthenticated, requireRole(['cliente']), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cliente = await storage.getClienteByUserId(userId);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente not found" });
      }
      const vendas = await storage.getVendasByCliente(cliente.id);
      res.json(vendas);
    } catch (error) {
      console.error("Error fetching vendas:", error);
      res.status(500).json({ message: "Failed to fetch vendas" });
    }
  });

  // Parcelas de uma venda
  app.get('/api/cliente/parcelas/:vendaId', isAuthenticated, requireRole(['cliente']), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cliente = await storage.getClienteByUserId(userId);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente not found" });
      }
      
      // Verificar se a venda pertence ao cliente
      const venda = await storage.getVenda(req.params.vendaId, cliente.loteadoraId);
      if (!venda || venda.clienteId !== cliente.id) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const parcelas = await storage.getParcelasByVenda(req.params.vendaId, cliente.loteadoraId);
      res.json(parcelas);
    } catch (error) {
      console.error("Error fetching parcelas:", error);
      res.status(500).json({ message: "Failed to fetch parcelas" });
    }
  });

  // Lote de uma venda
  app.get('/api/cliente/lote/:vendaId', isAuthenticated, requireRole(['cliente']), async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const cliente = await storage.getClienteByUserId(userId);
      if (!cliente) {
        return res.status(404).json({ message: "Cliente not found" });
      }
      
      // Verificar se a venda pertence ao cliente
      const venda = await storage.getVenda(req.params.vendaId, cliente.loteadoraId);
      if (!venda || venda.clienteId !== cliente.id) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const lote = await storage.getLote(venda.loteId, cliente.loteadoraId);
      if (!lote) {
        return res.status(404).json({ message: "Lote not found" });
      }
      
      // Buscar informações do empreendimento
      const empreendimento = await storage.getEmpreendimento(lote.empreendimentoId, cliente.loteadoraId);
      
      res.json({ lote, empreendimento });
    } catch (error) {
      console.error("Error fetching lote:", error);
      res.status(500).json({ message: "Failed to fetch lote" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
