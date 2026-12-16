// Arquivo: src/routes/index.js
const express = require('express');
const produtoRoutes = require('./produtoRoutes');
const pedidoRoutes = require('./pedidoRoutes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    mensagem: 'API Loja Mobile operando normalmente (Arquitetura em Camadas).',
    rotas: {
      produtos: '/produtos',
      pedidos: '/pedidos',
    },
  });
});

router.use('/produtos', produtoRoutes);
router.use('/pedidos', pedidoRoutes);

module.exports = router;
