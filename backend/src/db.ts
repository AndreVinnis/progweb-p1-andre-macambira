// Conexão e schema do SQLite. Só os models importam este arquivo.
import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync(process.env.DB_FILE ?? 'banco.db');

db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS concessionarias (
    id     INTEGER PRIMARY KEY AUTOINCREMENT,
    nome   TEXT NOT NULL,
    cnpj   TEXT NOT NULL UNIQUE,
    cidade TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS veiculos (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    marca            TEXT NOT NULL,
    modelo           TEXT NOT NULL,
    ano              INTEGER NOT NULL,
    placa            TEXT NOT NULL UNIQUE,
    preco_centavos   INTEGER NOT NULL CHECK (preco_centavos > 0),
    concessionaria_id INTEGER NOT NULL REFERENCES concessionarias (id)
  );
`);

// Dados de exemplo (fictícios): só entram se o banco estiver vazio.
// No Render grátis o arquivo some a cada reinício; assim a demo nunca abre vazia.
const { total } = db.prepare('SELECT COUNT(*) AS total FROM concessionarias').get() as { total: number };

if (total === 0) {
  const concessionaria = db.prepare('INSERT INTO concessionarias (nome, cnpj, cidade) VALUES (?, ?, ?)');
  const veiculo = db.prepare(
    `INSERT INTO veiculos (marca, modelo, ano, placa, preco_centavos, concessionaria_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
  );
  // CNPJ só com dígitos, como o frontend envia
  const serra = concessionaria.run('Serra Motors', '11111111000111', 'Campina Grande').lastInsertRowid;
  const litoral = concessionaria.run('Litoral Veículos', '22222222000122', 'João Pessoa').lastInsertRowid;
  veiculo.run('Fiat', 'Pulse', 2024, 'AAA1A11', 9990000, serra);
  veiculo.run('Volkswagen', 'T-Cross', 2023, 'BBB2B22', 12850000, serra);
  veiculo.run('Chevrolet', 'Onix', 2022, 'CCC3C33', 7590000, litoral);
}
