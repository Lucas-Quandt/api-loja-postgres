// Arquivo: src/routes/index.js
const express = require('express');
const produtoRoutes = require('./produtoRoutes');
const pedidoRoutes = require('./pedidoRoutes');

const router = express.Router();
const isProducao = Boolean(process.env.DATABASE_URL);

router.get('/', (req, res) => {
  res.json({
    mensagem: 'API Loja Mobile operando normalmente (Local e Nuvem/Render).',
    ambiente: isProducao ? 'Producao (Render)' : 'Desenvolvimento (Local)',
    rotas: {
      produtos: '/produtos',
      pedidos: '/pedidos',
    },
  });
});

router.use('/produtos', produtoRoutes);
router.use('/pedidos', pedidoRoutes);

module.exports = router;
