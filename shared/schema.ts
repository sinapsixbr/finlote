import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp, uuid, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (obrigatório para Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table - para autenticação com Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: text("role").notNull().default("cliente"), // 'admin', 'loteadora', 'cliente'
  loteadoraId: uuid("loteadora_id"), // null for admin, set for loteadora users
  clienteId: uuid("cliente_id"), // set only for cliente users
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Loteadoras
export const loteadoras = pgTable("loteadoras", {
  id: uuid("id").primaryKey().defaultRandom(),
  nome: text("nome").notNull(),
  cnpj: text("cnpj").notNull().unique(),
  email: text("email").notNull(),
  telefone: text("telefone"),
  endereco: text("endereco"),
  status: text("status").notNull().default("ativa"), // 'ativa', 'inativa'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLoteadoraSchema = createInsertSchema(loteadoras).omit({
  id: true,
  createdAt: true,
});

export type InsertLoteadora = z.infer<typeof insertLoteadoraSchema>;
export type Loteadora = typeof loteadoras.$inferSelect;

// Empreendimentos
export const empreendimentos = pgTable("empreendimentos", {
  id: uuid("id").primaryKey().defaultRandom(),
  loteadoraId: uuid("loteadora_id").notNull().references(() => loteadoras.id),
  nome: text("nome").notNull(),
  endereco: text("endereco").notNull(),
  cidade: text("cidade").notNull(),
  estado: text("estado").notNull(),
  descricao: text("descricao"),
  totalLotes: integer("total_lotes").notNull().default(0),
  lotesDisponiveis: integer("lotes_disponiveis").notNull().default(0),
  status: text("status").notNull().default("ativo"), // 'ativo', 'inativo'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertEmpreendimentoSchema = createInsertSchema(empreendimentos).omit({
  id: true,
  createdAt: true,
});

export type InsertEmpreendimento = z.infer<typeof insertEmpreendimentoSchema>;
export type Empreendimento = typeof empreendimentos.$inferSelect;

// Lotes
export const lotes = pgTable("lotes", {
  id: uuid("id").primaryKey().defaultRandom(),
  empreendimentoId: uuid("empreendimento_id").notNull().references(() => empreendimentos.id),
  numero: text("numero").notNull(),
  quadra: text("quadra"),
  area: decimal("area", { precision: 10, scale: 2 }).notNull(), // em m²
  preco: decimal("preco", { precision: 12, scale: 2 }).notNull(),
  status: text("status").notNull().default("disponivel"), // 'disponivel', 'reservado', 'vendido'
  observacoes: text("observacoes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLoteSchema = createInsertSchema(lotes).omit({
  id: true,
  createdAt: true,
});

export type InsertLote = z.infer<typeof insertLoteSchema>;
export type Lote = typeof lotes.$inferSelect;

// Clientes
export const clientes = pgTable("clientes", {
  id: uuid("id").primaryKey().defaultRandom(),
  loteadoraId: uuid("loteadora_id").notNull().references(() => loteadoras.id),
  userId: varchar("user_id").references(() => users.id), // Link para user do Replit Auth
  nome: text("nome").notNull(),
  cpf: text("cpf").notNull(),
  email: text("email").notNull(),
  telefone: text("telefone"),
  endereco: text("endereco"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertClienteSchema = createInsertSchema(clientes).omit({
  id: true,
  createdAt: true,
});

export type InsertCliente = z.infer<typeof insertClienteSchema>;
export type Cliente = typeof clientes.$inferSelect;

// Vendas
export const vendas = pgTable("vendas", {
  id: uuid("id").primaryKey().defaultRandom(),
  loteId: uuid("lote_id").notNull().references(() => lotes.id),
  clienteId: uuid("cliente_id").notNull().references(() => clientes.id),
  valorTotal: decimal("valor_total", { precision: 12, scale: 2 }).notNull(),
  entrada: decimal("entrada", { precision: 12, scale: 2 }),
  numeroParcelas: integer("numero_parcelas").notNull(),
  valorParcela: decimal("valor_parcela", { precision: 12, scale: 2 }).notNull(),
  dataVenda: timestamp("data_venda").defaultNow().notNull(),
  status: text("status").notNull().default("ativa"), // 'ativa', 'quitada', 'cancelada'
});

export const insertVendaSchema = createInsertSchema(vendas).omit({
  id: true,
  dataVenda: true,
});

export type InsertVenda = z.infer<typeof insertVendaSchema>;
export type Venda = typeof vendas.$inferSelect;

// Contratos
export const contratos = pgTable("contratos", {
  id: uuid("id").primaryKey().defaultRandom(),
  vendaId: uuid("venda_id").notNull().references(() => vendas.id),
  numeroContrato: text("numero_contrato").notNull().unique(),
  dataAssinatura: timestamp("data_assinatura"),
  status: text("status").notNull().default("pendente"), // 'pendente', 'assinado', 'cancelado'
  observacoes: text("observacoes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContratoSchema = createInsertSchema(contratos).omit({
  id: true,
  createdAt: true,
});

export type InsertContrato = z.infer<typeof insertContratoSchema>;
export type Contrato = typeof contratos.$inferSelect;

// Parcelas
export const parcelas = pgTable("parcelas", {
  id: uuid("id").primaryKey().defaultRandom(),
  vendaId: uuid("venda_id").notNull().references(() => vendas.id),
  numeroParcela: integer("numero_parcela").notNull(),
  valor: decimal("valor", { precision: 12, scale: 2 }).notNull(),
  dataVencimento: timestamp("data_vencimento").notNull(),
  dataPagamento: timestamp("data_pagamento"),
  status: text("status").notNull().default("pendente"), // 'pendente', 'pago', 'vencido'
  observacoes: text("observacoes"),
});

export const insertParcelaSchema = createInsertSchema(parcelas).omit({
  id: true,
});

export type InsertParcela = z.infer<typeof insertParcelaSchema>;
export type Parcela = typeof parcelas.$inferSelect;
