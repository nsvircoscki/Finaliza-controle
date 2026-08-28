import express from "express";
import cors from "cors";
import path from "node:path";
import { fileURLToPath } from "node:url";
import osRoutes from "./routes/osRoutes.js";
import { criarTabela } from "./controllers/osController.js";
// Importar db.js (via osController) já carrega o .env com caminho absoluto,
// então process.env.PORT abaixo já está disponível nesse ponto.

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PASTA_FRONTEND = path.join(__dirname, "../../frontend/dist");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/os", osRoutes);

// Serve o React já compilado (npm run build dentro de frontend/), para o
// sistema rodar como um site único, sem depender do servidor de desenvolvimento do Vite.
app.use(express.static(PASTA_FRONTEND));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

const PORT = process.env.PORT || 3001;

criarTabela()
  .then(() => {
    app.listen(PORT, () => console.log(`Backend rodando em http://localhost:${PORT}`));
  })
  .catch((erro) => {
    console.error("Falha ao conectar no banco:", erro);
    process.exit(1);
  });
