import {
  users,
  loteadoras,
  empreendimentos,
  lotes,
  clientes,
  vendas,
  contratos,
  parcelas,
  type User,
  type UpsertUser,
  type Loteadora,
  type InsertLoteadora,
  type Empreendimento,
  type InsertEmpreendimento,
  type Lote,
  type InsertLote,
  type Cliente,
  type InsertCliente,
  type Venda,
  type InsertVenda,
  type Contrato,
  type InsertContrato,
  type Parcela,
  type InsertParcela,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (obrigatório para Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Loteadora operations
  getAllLoteadoras(): Promise<Loteadora[]>;
  getLoteadora(id: string): Promise<Loteadora | undefined>;
  createLoteadora(data: InsertLoteadora): Promise<Loteadora>;
  updateLoteadora(id: string, data: Partial<InsertLoteadora>): Promise<Loteadora>;
  deleteLoteadora(id: string): Promise<void>;

  // Empreendimento operations (com verificação de tenant)
  getAllEmpreendimentos(loteadoraId: string): Promise<Empreendimento[]>;
  getEmpreendimento(id: string, loteadoraId: string): Promise<Empreendimento | undefined>;
  createEmpreendimento(data: InsertEmpreendimento): Promise<Empreendimento>;
  updateEmpreendimento(id: string, loteadoraId: string, data: Partial<InsertEmpreendimento>): Promise<Empreendimento>;
  deleteEmpreendimento(id: string, loteadoraId: string): Promise<void>;

  // Lote operations (com verificação de tenant)
  getAllLotesByLoteadora(loteadoraId: string): Promise<Lote[]>;
  getAllLotesByEmpreendimento(empreendimentoId: string, loteadoraId: string): Promise<Lote[]>;
  getLote(id: string, loteadoraId: string): Promise<Lote | undefined>;
  createLote(data: InsertLote, loteadoraId: string): Promise<Lote>;
  updateLote(id: string, loteadoraId: string, data: Partial<InsertLote>): Promise<Lote>;
  deleteLote(id: string, loteadoraId: string): Promise<void>;

  // Cliente operations (com verificação de tenant)
  getAllClientes(loteadoraId: string): Promise<Cliente[]>;
  getCliente(id: string, loteadoraId: string): Promise<Cliente | undefined>;
  getClienteByUserId(userId: string): Promise<Cliente | undefined>;
  createCliente(data: InsertCliente): Promise<Cliente>;
  updateCliente(id: string, loteadoraId: string, data: Partial<InsertCliente>): Promise<Cliente>;
  deleteCliente(id: string, loteadoraId: string): Promise<void>;

  // Venda operations (com verificação de tenant)
  getAllVendas(loteadoraId: string): Promise<Venda[]>;
  getVenda(id: string, loteadoraId: string): Promise<Venda | undefined>;
  getVendasByCliente(clienteId: string): Promise<Venda[]>;
  createVenda(data: InsertVenda, loteadoraId: string): Promise<Venda>;
  updateVenda(id: string, loteadoraId: string, data: Partial<InsertVenda>): Promise<Venda>;

  // Contrato operations (com verificação de tenant)
  getContratoByVenda(vendaId: string, loteadoraId: string): Promise<Contrato | undefined>;
  createContrato(data: InsertContrato, loteadoraId: string): Promise<Contrato>;
  updateContrato(id: string, loteadoraId: string, data: Partial<InsertContrato>): Promise<Contrato>;

  // Parcela operations (com verificação de tenant)
  getParcelasByVenda(vendaId: string, loteadoraId: string): Promise<Parcela[]>;
  getParcela(id: string, loteadoraId: string): Promise<Parcela | undefined>;
  createParcela(data: InsertParcela, loteadoraId: string): Promise<Parcela>;
  updateParcela(id: string, loteadoraId: string, data: Partial<InsertParcela>): Promise<Parcela>;

  // Dashboard/Stats
  getAdminStats(): Promise<any>;
  getLoteadoraStats(loteadoraId: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Loteadora operations
  async getAllLoteadoras(): Promise<Loteadora[]> {
    return await db.select().from(loteadoras).orderBy(desc(loteadoras.createdAt));
  }

  async getLoteadora(id: string): Promise<Loteadora | undefined> {
    const [loteadora] = await db.select().from(loteadoras).where(eq(loteadoras.id, id));
    return loteadora;
  }

  async createLoteadora(data: InsertLoteadora): Promise<Loteadora> {
    const [loteadora] = await db.insert(loteadoras).values(data).returning();
    return loteadora;
  }

  async updateLoteadora(id: string, data: Partial<InsertLoteadora>): Promise<Loteadora> {
    const [loteadora] = await db
      .update(loteadoras)
      .set(data)
      .where(eq(loteadoras.id, id))
      .returning();
    return loteadora;
  }

  async deleteLoteadora(id: string): Promise<void> {
    await db.delete(loteadoras).where(eq(loteadoras.id, id));
  }

  // Empreendimento operations (com verificação de tenant)
  async getAllEmpreendimentos(loteadoraId: string): Promise<Empreendimento[]> {
    return await db
      .select()
      .from(empreendimentos)
      .where(eq(empreendimentos.loteadoraId, loteadoraId))
      .orderBy(desc(empreendimentos.createdAt));
  }

  async getEmpreendimento(id: string, loteadoraId: string): Promise<Empreendimento | undefined> {
    const [empreendimento] = await db
      .select()
      .from(empreendimentos)
      .where(and(eq(empreendimentos.id, id), eq(empreendimentos.loteadoraId, loteadoraId)));
    return empreendimento;
  }

  async createEmpreendimento(data: InsertEmpreendimento): Promise<Empreendimento> {
    const [empreendimento] = await db.insert(empreendimentos).values(data).returning();
    return empreendimento;
  }

  async updateEmpreendimento(id: string, loteadoraId: string, data: Partial<InsertEmpreendimento>): Promise<Empreendimento> {
    // Defensive: reject attempts to change tenant identifier
    if (data.loteadoraId && data.loteadoraId !== loteadoraId) {
      throw new Error("Cannot change loteadoraId");
    }
    
    const [empreendimento] = await db
      .update(empreendimentos)
      .set(data)
      .where(and(eq(empreendimentos.id, id), eq(empreendimentos.loteadoraId, loteadoraId)))
      .returning();
    
    if (!empreendimento) {
      throw new Error("Empreendimento not found or access denied");
    }
    
    return empreendimento;
  }

  async deleteEmpreendimento(id: string, loteadoraId: string): Promise<void> {
    const result = await db
      .delete(empreendimentos)
      .where(and(eq(empreendimentos.id, id), eq(empreendimentos.loteadoraId, loteadoraId)))
      .returning();
    
    if (result.length === 0) {
      throw new Error("Empreendimento not found or access denied");
    }
  }

  // Lote operations (com verificação de tenant)
  async getAllLotesByLoteadora(loteadoraId: string): Promise<Lote[]> {
    const result = await db
      .select({ lote: lotes })
      .from(lotes)
      .innerJoin(empreendimentos, eq(lotes.empreendimentoId, empreendimentos.id))
      .where(eq(empreendimentos.loteadoraId, loteadoraId))
      .orderBy(desc(lotes.createdAt));
    return result.map(r => r.lote);
  }

  async getAllLotesByEmpreendimento(empreendimentoId: string, loteadoraId: string): Promise<Lote[]> {
    // Verificar que o empreendimento pertence à loteadora
    const empreendimento = await this.getEmpreendimento(empreendimentoId, loteadoraId);
    if (!empreendimento) {
      throw new Error("Empreendimento not found or access denied");
    }

    return await db
      .select()
      .from(lotes)
      .where(eq(lotes.empreendimentoId, empreendimentoId))
      .orderBy(lotes.numero);
  }

  async getLote(id: string, loteadoraId: string): Promise<Lote | undefined> {
    const result = await db
      .select({ lote: lotes })
      .from(lotes)
      .innerJoin(empreendimentos, eq(lotes.empreendimentoId, empreendimentos.id))
      .where(and(eq(lotes.id, id), eq(empreendimentos.loteadoraId, loteadoraId)));
    
    return result[0]?.lote;
  }

  async createLote(data: InsertLote, loteadoraId: string): Promise<Lote> {
    // Verificar que o empreendimento pertence à loteadora
    const empreendimento = await this.getEmpreendimento(data.empreendimentoId, loteadoraId);
    if (!empreendimento) {
      throw new Error("Empreendimento not found or access denied");
    }

    const [lote] = await db.insert(lotes).values(data).returning();
    
    // Atualizar contadores do empreendimento
    await db.execute(sql`
      UPDATE empreendimentos 
      SET total_lotes = total_lotes + 1,
          lotes_disponiveis = lotes_disponiveis + 1
      WHERE id = ${data.empreendimentoId}
    `);
    
    return lote;
  }

  async updateLote(id: string, loteadoraId: string, data: Partial<InsertLote>): Promise<Lote> {
    // Verificar ownership antes de atualizar
    const existing = await this.getLote(id, loteadoraId);
    if (!existing) {
      throw new Error("Lote not found or access denied");
    }

    // Defensive: reject attempts to change empreendimento (which could be cross-tenant)
    if (data.empreendimentoId && data.empreendimentoId !== existing.empreendimentoId) {
      // Verificar que o novo empreendimento também pertence à mesma loteadora
      const newEmpreendimento = await this.getEmpreendimento(data.empreendimentoId, loteadoraId);
      if (!newEmpreendimento) {
        throw new Error("Cannot move lote to empreendimento from different loteadora");
      }
    }

    const [lote] = await db
      .update(lotes)
      .set(data)
      .where(eq(lotes.id, id))
      .returning();
    
    return lote;
  }

  async deleteLote(id: string, loteadoraId: string): Promise<void> {
    const lote = await this.getLote(id, loteadoraId);
    if (!lote) {
      throw new Error("Lote not found or access denied");
    }

    await db.delete(lotes).where(eq(lotes.id, id));
    
    // Atualizar contadores do empreendimento
    await db.execute(sql`
      UPDATE empreendimentos 
      SET total_lotes = total_lotes - 1,
          lotes_disponiveis = CASE WHEN lotes_disponiveis > 0 THEN lotes_disponiveis - 1 ELSE 0 END
      WHERE id = ${lote.empreendimentoId}
    `);
  }

  // Cliente operations (com verificação de tenant)
  async getAllClientes(loteadoraId: string): Promise<Cliente[]> {
    return await db
      .select()
      .from(clientes)
      .where(eq(clientes.loteadoraId, loteadoraId))
      .orderBy(desc(clientes.createdAt));
  }

  async getCliente(id: string, loteadoraId: string): Promise<Cliente | undefined> {
    const [cliente] = await db
      .select()
      .from(clientes)
      .where(and(eq(clientes.id, id), eq(clientes.loteadoraId, loteadoraId)));
    return cliente;
  }

  async getClienteByUserId(userId: string): Promise<Cliente | undefined> {
    const [cliente] = await db.select().from(clientes).where(eq(clientes.userId, userId));
    return cliente;
  }

  async createCliente(data: InsertCliente): Promise<Cliente> {
    const [cliente] = await db.insert(clientes).values(data).returning();
    return cliente;
  }

  async updateCliente(id: string, loteadoraId: string, data: Partial<InsertCliente>): Promise<Cliente> {
    // Defensive: reject attempts to change tenant identifier
    if (data.loteadoraId && data.loteadoraId !== loteadoraId) {
      throw new Error("Cannot change loteadoraId");
    }
    
    const [cliente] = await db
      .update(clientes)
      .set(data)
      .where(and(eq(clientes.id, id), eq(clientes.loteadoraId, loteadoraId)))
      .returning();
    
    if (!cliente) {
      throw new Error("Cliente not found or access denied");
    }
    
    return cliente;
  }

  async deleteCliente(id: string, loteadoraId: string): Promise<void> {
    const result = await db
      .delete(clientes)
      .where(and(eq(clientes.id, id), eq(clientes.loteadoraId, loteadoraId)))
      .returning();
    
    if (result.length === 0) {
      throw new Error("Cliente not found or access denied");
    }
  }

  // Venda operations (com verificação de tenant)
  async getAllVendas(loteadoraId: string): Promise<Venda[]> {
    const result = await db
      .select({ venda: vendas })
      .from(vendas)
      .innerJoin(clientes, eq(vendas.clienteId, clientes.id))
      .where(eq(clientes.loteadoraId, loteadoraId))
      .orderBy(desc(vendas.dataVenda));
    return result.map(r => r.venda);
  }

  async getVenda(id: string, loteadoraId: string): Promise<Venda | undefined> {
    const result = await db
      .select({ venda: vendas })
      .from(vendas)
      .innerJoin(clientes, eq(vendas.clienteId, clientes.id))
      .where(and(eq(vendas.id, id), eq(clientes.loteadoraId, loteadoraId)));
    
    return result[0]?.venda;
  }

  async getVendasByCliente(clienteId: string): Promise<Venda[]> {
    return await db
      .select()
      .from(vendas)
      .where(eq(vendas.clienteId, clienteId))
      .orderBy(desc(vendas.dataVenda));
  }

  async createVenda(data: InsertVenda, loteadoraId: string): Promise<Venda> {
    // Verificar que o cliente pertence à loteadora
    const cliente = await this.getCliente(data.clienteId, loteadoraId);
    if (!cliente) {
      throw new Error("Cliente not found or access denied");
    }

    // Verificar que o lote pertence à loteadora
    const lote = await this.getLote(data.loteId, loteadoraId);
    if (!lote) {
      throw new Error("Lote not found or access denied");
    }

    const [venda] = await db.insert(vendas).values(data).returning();
    
    // Atualizar status do lote para vendido
    await db
      .update(lotes)
      .set({ status: 'vendido' })
      .where(eq(lotes.id, data.loteId));
    
    // Atualizar contador de lotes disponíveis
    await db.execute(sql`
      UPDATE empreendimentos 
      SET lotes_disponiveis = CASE WHEN lotes_disponiveis > 0 THEN lotes_disponiveis - 1 ELSE 0 END
      WHERE id = ${lote.empreendimentoId}
    `);
    
    return venda;
  }

  async updateVenda(id: string, loteadoraId: string, data: Partial<InsertVenda>): Promise<Venda> {
    // Verificar ownership antes de atualizar
    const existing = await this.getVenda(id, loteadoraId);
    if (!existing) {
      throw new Error("Venda not found or access denied");
    }

    // Defensive: reject attempts to change cliente or lote to different tenant
    if (data.clienteId && data.clienteId !== existing.clienteId) {
      const newCliente = await this.getCliente(data.clienteId, loteadoraId);
      if (!newCliente) {
        throw new Error("Cannot change venda to cliente from different loteadora");
      }
    }
    
    if (data.loteId && data.loteId !== existing.loteId) {
      const newLote = await this.getLote(data.loteId, loteadoraId);
      if (!newLote) {
        throw new Error("Cannot change venda to lote from different loteadora");
      }
    }

    const [venda] = await db
      .update(vendas)
      .set(data)
      .where(eq(vendas.id, id))
      .returning();
    
    return venda;
  }

  // Contrato operations (com verificação de tenant)
  async getContratoByVenda(vendaId: string, loteadoraId: string): Promise<Contrato | undefined> {
    // Verificar que a venda pertence à loteadora
    const venda = await this.getVenda(vendaId, loteadoraId);
    if (!venda) {
      throw new Error("Venda not found or access denied");
    }

    const [contrato] = await db.select().from(contratos).where(eq(contratos.vendaId, vendaId));
    return contrato;
  }

  async createContrato(data: InsertContrato, loteadoraId: string): Promise<Contrato> {
    // Verificar que a venda pertence à loteadora
    const venda = await this.getVenda(data.vendaId, loteadoraId);
    if (!venda) {
      throw new Error("Venda not found or access denied");
    }

    const [contrato] = await db.insert(contratos).values(data).returning();
    return contrato;
  }

  async updateContrato(id: string, loteadoraId: string, data: Partial<InsertContrato>): Promise<Contrato> {
    // Verificar ownership através da venda
    const [existing] = await db
      .select({ contrato: contratos })
      .from(contratos)
      .innerJoin(vendas, eq(contratos.vendaId, vendas.id))
      .innerJoin(clientes, eq(vendas.clienteId, clientes.id))
      .where(and(eq(contratos.id, id), eq(clientes.loteadoraId, loteadoraId)));
    
    if (!existing) {
      throw new Error("Contrato not found or access denied");
    }

    // Defensive: reject attempts to change vendaId
    if (data.vendaId && data.vendaId !== existing.contrato.vendaId) {
      const newVenda = await this.getVenda(data.vendaId, loteadoraId);
      if (!newVenda) {
        throw new Error("Cannot change contrato to venda from different loteadora");
      }
    }

    const [contrato] = await db
      .update(contratos)
      .set(data)
      .where(eq(contratos.id, id))
      .returning();
    
    return contrato;
  }

  // Parcela operations (com verificação de tenant)
  async getParcelasByVenda(vendaId: string, loteadoraId: string): Promise<Parcela[]> {
    // Verificar que a venda pertence à loteadora
    const venda = await this.getVenda(vendaId, loteadoraId);
    if (!venda) {
      throw new Error("Venda not found or access denied");
    }

    return await db
      .select()
      .from(parcelas)
      .where(eq(parcelas.vendaId, vendaId))
      .orderBy(parcelas.numeroParcela);
  }

  async getParcela(id: string, loteadoraId: string): Promise<Parcela | undefined> {
    const result = await db
      .select({ parcela: parcelas })
      .from(parcelas)
      .innerJoin(vendas, eq(parcelas.vendaId, vendas.id))
      .innerJoin(clientes, eq(vendas.clienteId, clientes.id))
      .where(and(eq(parcelas.id, id), eq(clientes.loteadoraId, loteadoraId)));
    
    return result[0]?.parcela;
  }

  async createParcela(data: InsertParcela, loteadoraId: string): Promise<Parcela> {
    // Verificar que a venda pertence à loteadora
    const venda = await this.getVenda(data.vendaId, loteadoraId);
    if (!venda) {
      throw new Error("Venda not found or access denied");
    }

    const [parcela] = await db.insert(parcelas).values(data).returning();
    return parcela;
  }

  async updateParcela(id: string, loteadoraId: string, data: Partial<InsertParcela>): Promise<Parcela> {
    // Verificar ownership antes de atualizar
    const existing = await this.getParcela(id, loteadoraId);
    if (!existing) {
      throw new Error("Parcela not found or access denied");
    }

    // Defensive: reject attempts to change vendaId
    if (data.vendaId && data.vendaId !== existing.vendaId) {
      const newVenda = await this.getVenda(data.vendaId, loteadoraId);
      if (!newVenda) {
        throw new Error("Cannot change parcela to venda from different loteadora");
      }
    }

    const [parcela] = await db
      .update(parcelas)
      .set(data)
      .where(eq(parcelas.id, id))
      .returning();
    
    return parcela;
  }

  // Dashboard/Stats
  async getAdminStats(): Promise<any> {
    const result = await db.execute(sql`
      SELECT 
        COUNT(DISTINCT l.id) as total_loteadoras,
        COUNT(DISTINCT e.id) as total_empreendimentos,
        COUNT(DISTINCT v.id) as vendas_mes,
        COALESCE(SUM(v.valor_total), 0) as receita_total
      FROM loteadoras l
      LEFT JOIN empreendimentos e ON e.loteadora_id = l.id
      LEFT JOIN lotes lo ON lo.empreendimento_id = e.id
      LEFT JOIN vendas v ON v.lote_id = lo.id AND EXTRACT(MONTH FROM v.data_venda) = EXTRACT(MONTH FROM CURRENT_DATE)
    `);
    return result.rows[0] || { total_loteadoras: 0, total_empreendimentos: 0, vendas_mes: 0, receita_total: 0 };
  }

  async getLoteadoraStats(loteadoraId: string): Promise<any> {
    const result = await db.execute(sql`
      SELECT 
        COUNT(DISTINCT e.id) as total_empreendimentos,
        COUNT(DISTINCT CASE WHEN lo.status = 'disponivel' THEN lo.id END) as lotes_disponiveis,
        COUNT(DISTINCT v.id) as vendas_mes,
        COALESCE(SUM(v.valor_total), 0) as receita_mensal
      FROM loteadoras l
      LEFT JOIN empreendimentos e ON e.loteadora_id = l.id
      LEFT JOIN lotes lo ON lo.empreendimento_id = e.id
      LEFT JOIN vendas v ON v.lote_id = lo.id AND EXTRACT(MONTH FROM v.data_venda) = EXTRACT(MONTH FROM CURRENT_DATE)
      WHERE l.id = ${loteadoraId}
      GROUP BY l.id
    `);
    return result.rows[0] || { total_empreendimentos: 0, lotes_disponiveis: 0, vendas_mes: 0, receita_mensal: 0 };
  }
}

export const storage = new DatabaseStorage();
