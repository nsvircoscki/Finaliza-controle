import pg from "pg";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Caminho absoluto do .env, para funcionar não importa de qual pasta o
// processo é iniciado (pm2, atalho, Agendador de Tarefas, etc.).
dotenv.config({ path: path.join(__dirname, "../.env") });

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});
