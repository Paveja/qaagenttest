import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

export const inquiries = sqliteTable(
  "inquiries",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    company: text("company").notNull().default(""),
    plan: text("plan").notNull().default(""),
    message: text("message").notNull(),
    createdAt: integer("created_at").notNull(),
  },
  (table) => [
    index("inquiries_email_created_idx").on(table.email, table.createdAt),
    index("inquiries_created_idx").on(table.createdAt),
  ],
);

export function openDatabase(path: string) {
  if (path !== ":memory:") mkdirSync(dirname(resolve(path)), { recursive: true });
  const client = new Database(path);
  client.pragma("foreign_keys = ON");
  client.pragma("busy_timeout = 5000");
  client.pragma("journal_mode = WAL");
  const version = client.pragma("user_version", { simple: true }) as number;
  if (version < 1) {
    client.transaction(() => {
      client.exec(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id TEXT PRIMARY KEY NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          company TEXT NOT NULL DEFAULT '',
          plan TEXT NOT NULL DEFAULT '' CHECK (plan IN ('', 'Starter', 'Team', 'Business')),
          message TEXT NOT NULL,
          created_at INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS inquiries_email_created_idx ON inquiries(email, created_at);
        CREATE INDEX IF NOT EXISTS inquiries_created_idx ON inquiries(created_at);
        PRAGMA user_version = 1;
      `);
    })();
  }
  return drizzle(client, { schema: { inquiries } });
}
export type OrbitDatabase = ReturnType<typeof openDatabase>;
const globalDatabase = globalThis as typeof globalThis & { orbitDatabase?: OrbitDatabase };
export function getDatabase() {
  globalDatabase.orbitDatabase ??= openDatabase(process.env.DATABASE_PATH || "./data/orbit.db");
  return globalDatabase.orbitDatabase;
}
