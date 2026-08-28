import { pool } from "../db.js";

export const STATUS_OPCOES = ["Aberta", "Concluída"];

export async function criarTabela() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ordens_servico (
      id INTEGER PRIMARY KEY,
      cliente TEXT NOT NULL,
      contato TEXT,
      movel_desejado TEXT,
      tecido_f TEXT,
      tecido_t TEXT,
      data_entrada TIMESTAMP NOT NULL DEFAULT NOW(),
      status TEXT NOT NULL DEFAULT 'Aberta',
      valor_total NUMERIC(10, 2),
      sinal_pago NUMERIC(10, 2),
      observacoes TEXT,
      data_atualizacao TIMESTAMP
    )
  `);
  // Garante que instalações antigas (criadas com SERIAL) parem de gerar
  // o número sozinhas, já que agora quem preenche o formulário escolhe o número.
  await pool.query(`ALTER TABLE ordens_servico ALTER COLUMN id DROP DEFAULT`);
  // Migração de instalações antigas: troca o campo "vendedor" por dois
  // campos de tipo de tecido (F e T).
  await pool.query(`ALTER TABLE ordens_servico ADD COLUMN IF NOT EXISTS tecido_f TEXT`);
  await pool.query(`ALTER TABLE ordens_servico ADD COLUMN IF NOT EXISTS tecido_t TEXT`);
  await pool.query(`ALTER TABLE ordens_servico DROP COLUMN IF EXISTS vendedor`);
}

export async function listar(req, res) {
  const { busca = "", status = "Todos" } = req.query;

  let sql = "SELECT * FROM ordens_servico WHERE 1=1";
  const parametros = [];

  if (busca) {
    parametros.push(`%${busca}%`, `%${busca}%`);
    sql += ` AND (CAST(id AS TEXT) ILIKE $${parametros.length - 1} OR cliente ILIKE $${parametros.length})`;
  }

  if (status && status !== "Todos") {
    parametros.push(status);
    sql += ` AND status = $${parametros.length}`;
  }

  sql += " ORDER BY id DESC";

  const resultado = await pool.query(sql, parametros);
  res.json(resultado.rows);
}

export async function buscarPorId(req, res) {
  const { id } = req.params;
  const resultado = await pool.query("SELECT * FROM ordens_servico WHERE id = $1", [id]);
  if (resultado.rows.length === 0) {
    return res.status(404).json({ erro: "Ordem de serviço não encontrada." });
  }
  res.json(resultado.rows[0]);
}

export async function criar(req, res) {
  const { id, cliente, contato, movel_desejado, tecido_f, tecido_t, status, valor_total, sinal_pago, observacoes } = req.body;

  if (!id) {
    return res.status(400).json({ erro: "O número da OS é obrigatório." });
  }
  if (!cliente || !cliente.trim()) {
    return res.status(400).json({ erro: "O campo Cliente é obrigatório." });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO ordens_servico
         (id, cliente, contato, movel_desejado, tecido_f, tecido_t, status, valor_total, sinal_pago, observacoes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [id, cliente, contato, movel_desejado, tecido_f, tecido_t, status || "Aberta", valor_total || null, sinal_pago || null, observacoes]
    );
    res.status(201).json(resultado.rows[0]);
  } catch (erro) {
    if (erro.code === "23505") {
      return res.status(409).json({ erro: `Já existe uma OS com o número ${id}.` });
    }
    throw erro;
  }
}

export async function excluir(req, res) {
  const { id } = req.params;

  const resultado = await pool.query("DELETE FROM ordens_servico WHERE id = $1 RETURNING id", [id]);

  if (resultado.rows.length === 0) {
    return res.status(404).json({ erro: "Ordem de serviço não encontrada." });
  }

  res.status(204).end();
}

export async function atualizarStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

  const resultado = await pool.query(
    `UPDATE ordens_servico SET status = $1, data_atualizacao = NOW() WHERE id = $2 RETURNING *`,
    [status, id]
  );

  if (resultado.rows.length === 0) {
    return res.status(404).json({ erro: "Ordem de serviço não encontrada." });
  }

  res.json(resultado.rows[0]);
}

export async function atualizar(req, res) {
  const { id } = req.params;
  const { cliente, contato, movel_desejado, tecido_f, tecido_t, status, valor_total, sinal_pago, observacoes } = req.body;

  if (!cliente || !cliente.trim()) {
    return res.status(400).json({ erro: "O campo Cliente é obrigatório." });
  }

  const resultado = await pool.query(
    `UPDATE ordens_servico
     SET cliente = $1, contato = $2, movel_desejado = $3, tecido_f = $4, tecido_t = $5,
         status = $6, valor_total = $7, sinal_pago = $8, observacoes = $9,
         data_atualizacao = NOW()
     WHERE id = $10
     RETURNING *`,
    [cliente, contato, movel_desejado, tecido_f, tecido_t, status, valor_total || null, sinal_pago || null, observacoes, id]
  );

  if (resultado.rows.length === 0) {
    return res.status(404).json({ erro: "Ordem de serviço não encontrada." });
  }

  res.json(resultado.rows[0]);
}
