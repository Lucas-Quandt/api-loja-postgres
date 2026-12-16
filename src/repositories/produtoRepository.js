// Arquivo: src/repositories/produtoRepository.js
const pool = require('../config/database');

async function listarTodos() {
  const resultado = await pool.query('SELECT * FROM produtos ORDER BY id ASC');
  return resultado.rows;
}

async function buscarPorId(id) {
  const resultado = await pool.query('SELECT * FROM produtos WHERE id = $1', [id]);
  return resultado.rows[0] || null;
}

async function criar({ nome, categoria, preco, estoque }) {
  const query = `
    INSERT INTO produtos (nome, categoria, preco, estoque)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const resultado = await pool.query(query, [nome, categoria, preco, estoque]);
  return resultado.rows[0];
}

async function atualizar(id, { nome, categoria, preco, estoque }) {
  const query = `
    UPDATE produtos
    SET nome = $1, categoria = $2, preco = $3, estoque = $4
    WHERE id = $5
    RETURNING *
  `;
  const resultado = await pool.query(query, [nome, categoria, preco, estoque, id]);
  return resultado.rows[0] || null;
}

async function excluir(id) {
  const resultado = await pool.query(
    'DELETE FROM produtos WHERE id = $1 RETURNING *',
    [id]
  );
  return resultado.rows[0] || null;
}

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
