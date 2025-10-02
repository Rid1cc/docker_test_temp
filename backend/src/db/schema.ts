import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const todos = sqliteTable("todos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  done: integer("done").notNull().default(0), // boolean jako 0/1
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});
