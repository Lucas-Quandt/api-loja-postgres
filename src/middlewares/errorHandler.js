// Arquivo: src/middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const mensagem = err.statusCode
    ? err.message
    : 'Erro interno inesperado no servidor.';

  if (statusCode === 500) {
    console.error('[Erro Interno 500]:', err);
  }

  return res.status(statusCode).json({ erro: mensagem });
}

module.exports = errorHandler;
