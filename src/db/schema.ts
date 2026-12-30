// pg-core PostgreSQL用のsupabaseのやつ
import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";

// drizzleのschameテーブル src/db/schema.tsとindex.tsで
export const ranking = pgTable("ranking", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  score: integer("score").notNull(),
  created_at: timestamp("created_at").defaultNow()
})