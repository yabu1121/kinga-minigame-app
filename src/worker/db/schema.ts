import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const ranking = sqliteTable("ranking", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  score: integer("score").notNull(),
  // どの年のバージョンで出した点数か
  version: integer("version").notNull().default(2026),
  // SQLite には日時の型がないので、UTC の秒数で持つ
  created_at: integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`),
});
