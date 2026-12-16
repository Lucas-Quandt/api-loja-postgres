// Arquivo: src/controllers/pedidoController.js
const pedidoService = require('../services/pedidoService');

async function listar(req, res, next) {
  try {
    const pedidos = await pedidoService.listarPedidos();
    return res.status(200).json(pedidos);
  } catch (erro) {
    return next(erro);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const pedido = await pedidoService.buscarPedidoPorId(req.params.id);
    return res.status(200).json(pedido);
  } catch (erro) {
    return next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const novoPedido = await pedidoService.criarPedido(req.body);
    return res.status(201).json(novoPedido);
  } catch (erro) {
    return next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const pedidoAtualizado = await pedidoService.atualizarPedido(req.params.id, req.body);
    return res.status(200).json(pedidoAtualizado);
  } catch (erro) {
    return next(erro);
  }
}

async function excluir(req, res, next) {
  try {
    const pedidoRemovido = await pedidoService.excluirPedido(req.params.id);
    return res.status(200).json({
      mensagem: 'Pedido removido com sucesso.',
      pedido: pedidoRemovido,
    });
  } catch (erro) {
    return next(erro);
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  atualizar,
  excluir,
};
