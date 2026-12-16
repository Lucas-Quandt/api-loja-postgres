// Arquivo: src/config/database.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'BemVindo!',
  database: process.env.DB_NAME || 'postgres',
});

pool.on('connect', () => {
  console.log('[PostgreSQL] Conexao estabelecida com o banco:', process.env.DB_NAME || 'postgres');
});

pool.on('error', (err) => {
  console.error('[PostgreSQL] Erro inesperado no cliente ocioso:', err);
});

module.exports = pool;
