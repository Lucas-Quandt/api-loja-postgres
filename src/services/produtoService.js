// Arquivo: src/services/produtoService.js
const produtoRepository = require('../repositories/produtoRepository');

function criarErro(mensagem, statusCode) {
  const erro = new Error(mensagem);
  erro.statusCode = statusCode;
  return erro;
}

function validarDadosProduto({ nome, categoria, preco, estoque }) {
  if (!nome || !String(nome).trim() || !categoria || !String(categoria).trim()) {
    throw criarErro('Nome e categoria sao obrigatorios.', 400);
  }

  const precoNum = Number(preco);
  const estoqueNum = estoque !== undefined ? Number(estoque) : 0;

  if (isNaN(precoNum) || precoNum <= 0) {
    throw criarErro('Informe um preco numerico maior que zero.', 400);
  }

  if (isNaN(estoqueNum) || estoqueNum < 0) {
    throw criarErro('O estoque deve ser um numero maior ou igual a zero.', 400);
  }

  return {
    nome: String(nome).trim(),
    categoria: String(categoria).trim(),
    preco: precoNum,
    estoque: estoqueNum,
  };
}

async function listarProdutos() {
  return produtoRepository.listarTodos();
}

async function buscarProdutoPorId(id) {
  const produto = await produtoRepository.buscarPorId(id);
  if (!produto) {
    throw criarErro('Produto nao encontrado.', 404);
  }
  return produto;
}

async function criarProduto(dados) {
  const dadosValidados = validarDadosProduto(dados);
  return produtoRepository.criar(dadosValidados);
}

async function atualizarProduto(id, dados) {
  const dadosValidados = validarDadosProduto(dados);
  const atualizado = await produtoRepository.atualizar(id, dadosValidados);

  if (!atualizado) {
    throw criarErro('Produto nao encontrado para atualizacao.', 404);
  }

  return atualizado;
}

async function excluirProduto(id) {
  const removido = await produtoRepository.excluir(id);
  if (!removido) {
    throw criarErro('Produto nao encontrado para exclusao.', 404);
  }
  return removido;
}

module.exports = {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  excluirProduto,
};
