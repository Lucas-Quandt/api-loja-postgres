// Arquivo: src/services/pedidoService.js
const pedidoRepository = require('../repositories/pedidoRepository');
const produtoRepository = require('../repositories/produtoRepository');

function criarErro(mensagem, statusCode) {
  const erro = new Error(mensagem);
  erro.statusCode = statusCode;
  return erro;
}

async function prepararDadosPedido({ cliente, produto_id, quantidade, status }) {
  if (!cliente || !String(cliente).trim()) {
    throw criarErro('O nome do cliente e obrigatorio.', 400);
  }

  const produtoIdNum = Number(produto_id);
  const qtdNum = Number(quantidade);

  if (isNaN(produtoIdNum) || produtoIdNum <= 0) {
    throw criarErro('Informe um produto_id valido.', 400);
  }

  if (isNaN(qtdNum) || qtdNum <= 0) {
    throw criarErro('A quantidade deve ser maior que zero.', 400);
  }

  const produto = await produtoRepository.buscarPorId(produtoIdNum);
  if (!produto) {
    throw criarErro('Produto informado nao existe.', 404);
  }

  const valorTotal = Number((Number(produto.preco) * qtdNum).toFixed(2));
  const statusFinal = status && String(status).trim() ? String(status).trim() : 'Pendente';

  return {
    produto,
    payload: {
      cliente: String(cliente).trim(),
      produto_id: produtoIdNum,
      quantidade: qtdNum,
      valor_total: valorTotal,
      status: statusFinal,
    },
  };
}

async function listarPedidos() {
  return pedidoRepository.listarTodos();
}

async function buscarPedidoPorId(id) {
  const pedido = await pedidoRepository.buscarPorId(id);
  if (!pedido) {
    throw criarErro('Pedido nao encontrado.', 404);
  }
  return pedido;
}

async function criarPedido(dados) {
  const { produto, payload } = await prepararDadosPedido(dados);
  const pedidoCriado = await pedidoRepository.criar(payload);

  return {
    ...pedidoCriado,
    produto_nome: produto.nome,
    produto_preco: produto.preco,
  };
}

async function atualizarPedido(id, dados) {
  const { produto, payload } = await prepararDadosPedido(dados);
  const pedidoAtualizado = await pedidoRepository.atualizar(id, payload);

  if (!pedidoAtualizado) {
    throw criarErro('Pedido nao encontrado para atualizacao.', 404);
  }

  return {
    ...pedidoAtualizado,
    produto_nome: produto.nome,
    produto_preco: produto.preco,
  };
}

async function excluirPedido(id) {
  const removido = await pedidoRepository.excluir(id);
  if (!removido) {
    throw criarErro('Pedido nao encontrado para exclusao.', 404);
  }
  return removido;
}

module.exports = {
  listarPedidos,
  buscarPedidoPorId,
  criarPedido,
  atualizarPedido,
  excluirPedido,
};
