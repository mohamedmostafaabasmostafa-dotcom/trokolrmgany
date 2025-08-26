import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  phoneNumber: text("phone_number").notNull().unique(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  address: text("address").notNull(),
});

export const insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
});

export const phoneSearchSchema = z.object({
  phoneNumber: z.string()
    .min(11, "رقم الهاتف يجب أن يكون 11 رقم")
    .max(14, "رقم الهاتف طويل جداً")
    .regex(/^(\+20|20|0)?1[0-9]{9}$/, "يجب أن يبدأ الرقم بـ 01 ويكون رقم مصري صحيح"),
});

export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;
export type PhoneSearch = z.infer<typeof phoneSearchSchema>;

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
