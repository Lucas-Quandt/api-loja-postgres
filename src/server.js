// Arquivo: src/server.js
require('dotenv').config();
const app = require('./app');

const PORT = Number(process.env.PORT) || 3000;

// Escuta em 0.0.0.0 para aceitar conexoes do localhost e do Emulador Android (10.0.2.2)
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando em http://localhost:${PORT} (Emulador: http://10.0.2.2:${PORT})`);
});
