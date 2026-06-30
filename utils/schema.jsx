import {
  integer,
  numeric,
  pgTable,
  serial,
  varchar,
  boolean,
} from "drizzle-orm/pg-core";

export const Budgets = pgTable("budgets", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  amount: varchar("amount").notNull(),
  icon: varchar("icon"),
  createdBy: varchar("createdBy").notNull(),
});

export const Incomes = pgTable("incomes", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  amount: varchar("amount").notNull(),
  icon: varchar("icon"),
  recurring: boolean("recurring").default(false),
  createdBy: varchar("createdBy").notNull(),
});

export const Expenses = pgTable("expenses", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  amount: numeric("amount").notNull().default('0'),
  budgetId: integer("budgetId").references(() => Budgets.id),
  recurring: boolean("recurring").default(false),
  createdAt: varchar("createdAt").notNull(),
});

export const Goals = pgTable("goals", {
  id: serial("id").primaryKey(),
  name: varchar("name").notNull(),
  target: numeric("target").notNull().default('0'),
  saved: numeric("saved").notNull().default('0'),
  icon: varchar("icon"),
  targetDate: varchar("targetDate"),
  createdBy: varchar("createdBy").notNull(),
});
