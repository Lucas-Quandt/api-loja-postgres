// Arquivo: src/controllers/produtoController.js
const produtoService = require('../services/produtoService');

async function listar(req, res, next) {
  try {
    const produtos = await produtoService.listarProdutos();
    return res.status(200).json(produtos);
  } catch (erro) {
    return next(erro);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const produto = await produtoService.buscarProdutoPorId(req.params.id);
    return res.status(200).json(produto);
  } catch (erro) {
    return next(erro);
  }
}

async function criar(req, res, next) {
  try {
    const novoProduto = await produtoService.criarProduto(req.body);
    return res.status(201).json(novoProduto);
  } catch (erro) {
    return next(erro);
  }
}

async function atualizar(req, res, next) {
  try {
    const produtoAtualizado = await produtoService.atualizarProduto(req.params.id, req.body);
    return res.status(200).json(produtoAtualizado);
  } catch (erro) {
    return next(erro);
  }
}

async function excluir(req, res, next) {
  try {
    const produtoRemovido = await produtoService.excluirProduto(req.params.id);
    return res.status(200).json({
      mensagem: 'Produto removido com sucesso.',
      produto: produtoRemovido,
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
