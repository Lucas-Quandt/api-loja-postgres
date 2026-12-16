// Arquivo: src/repositories/pedidoRepository.js
const pool = require('../config/database');

async function listarTodos() {
  const query = `
    SELECT
      p.id,
      p.cliente,
      p.produto_id,
      pr.nome AS produto_nome,
      pr.preco AS produto_preco,
      p.quantidade,
      p.valor_total,
      p.status,
      p.criado_em
    FROM pedidos p
    INNER JOIN produtos pr ON p.produto_id = pr.id
    ORDER BY p.id DESC
  `;
  const resultado = await pool.query(query);
  return resultado.rows;
}

async function buscarPorId(id) {
  const query = `
    SELECT
      p.id,
      p.cliente,
      p.produto_id,
      pr.nome AS produto_nome,
      pr.preco AS produto_preco,
      p.quantidade,
      p.valor_total,
      p.status,
      p.criado_em
    FROM pedidos p
    INNER JOIN produtos pr ON p.produto_id = pr.id
    WHERE p.id = $1
  `;
  const resultado = await pool.query(query, [id]);
  return resultado.rows[0] || null;
}

async function create({ cliente, produto_id, quantidade, valor_total, status }) {
  const query = `
    INSERT INTO pedidos (cliente, produto_id, quantidade, valor_total, status)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  const resultado = await pool.query(query, [
    cliente,
    produto_id,
    quantidade,
    valor_total,
    status,
  ]);
  return resultado.rows[0];
}

async function atualizar(id, { cliente, produto_id, quantidade, valor_total, status }) {
  const query = `
    UPDATE pedidos
    SET cliente = $1, produto_id = $2, quantidade = $3, valor_total = $4, status = $5
    WHERE id = $6
    RETURNING *
  `;
  const resultado = await pool.query(query, [
    cliente,
    produto_id,
    quantidade,
    valor_total,
    status,
    id,
  ]);
  return resultado.rows[0] || null;
}

async function excluir(id) {
  const resultado = await pool.query(
    'DELETE FROM pedidos WHERE id = $1 RETURNING *',
    [id]
  );
  return resultado.rows[0] || null;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar: create,
  atualizar,
  excluir,
};
