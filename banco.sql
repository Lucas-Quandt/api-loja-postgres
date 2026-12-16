-- Arquivo: banco.sql
-- Script de criacao das tabelas Produtos e Pedidos no banco 'postgres'

DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS produtos;

CREATE TABLE produtos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  preco NUMERIC(10, 2) NOT NULL,
  estoque INTEGER NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
  id SERIAL PRIMARY KEY,
  cliente VARCHAR(120) NOT NULL,
  produto_id INTEGER NOT NULL REFERENCES produtos(id) ON DELETE CASCADE,
  quantidade INTEGER NOT NULL DEFAULT 1,
  valor_total NUMERIC(10, 2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Pendente',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Carga inicial (Seed) de Produtos
INSERT INTO produtos (nome, categoria, preco, estoque) VALUES
  ('Teclado Mecanico RGB', 'Perifericos', 249.90, 15),
  ('Mouse Sem Fio Ergonomico', 'Perifericos', 129.50, 25),
  ('Monitor 24 Polegadas Full HD', 'Monitores', 899.00, 8),
  ('Headset Gamer USB 7.1', 'Audio', 199.00, 12);

-- Carga inicial (Seed) de Pedidos
INSERT INTO pedidos (cliente, produto_id, quantidade, valor_total, status) VALUES
  ('Ana Paula Souza', 1, 2, 499.80, 'Entregue'),
  ('Carlos Eduardo Lima', 3, 1, 899.00, 'Pendente');
