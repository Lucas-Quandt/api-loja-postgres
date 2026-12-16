// Arquivo: src/config/database.js
// Configuração híbrida do Pool de Conexões (Local e Produção/Render)

const { Pool } = require('pg');
require('dotenv').config();

const isProducao = Boolean(process.env.DATABASE_URL);

const pool = isProducao
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false,
      },
    })
  : new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'BemVindo!',
      database: process.env.DB_NAME || 'postgres',
    });

pool.on('connect', () => {
  console.log(
    '[PostgreSQL] Conexão estabelecida:',
    isProducao ? 'Banco em Nuvem (SSL)' : 'Banco Local'
  );
});

pool.on('error', (err) => {
  console.error('[PostgreSQL] Erro inesperado no cliente ocioso:', err);
});

module.exports = pool;
