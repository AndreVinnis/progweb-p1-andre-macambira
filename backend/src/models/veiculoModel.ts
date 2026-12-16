import { db } from '../db.ts';

export type Veiculo = {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  placa: string;
  precoCentavos: number; // dinheiro em inteiro de centavos: R$ 89.900,00 = 8990000
  concessionariaId: number;
};

export type VeiculoInput = Omit<Veiculo, 'id'>;

// As colunas usam snake_case; o AS devolve os nomes que a API já usava
const SELECT = `SELECT id, marca, modelo, ano, placa,
  preco_centavos AS precoCentavos, concessionaria_id AS concessionariaId
  FROM veiculos`;

export const veiculoModel = {
  listar(): Veiculo[] {
    return db.prepare(`${SELECT} ORDER BY id`).all() as unknown as Veiculo[];
  },

  listarPorConcessionaria(concessionariaId: number): Veiculo[] {
    return db
      .prepare(`${SELECT} WHERE concessionaria_id = ? ORDER BY id`)
      .all(concessionariaId) as unknown as Veiculo[];
  },

  buscarPorId(id: number): Veiculo | null {
    const linha = db.prepare(`${SELECT} WHERE id = ?`).get(id);
    return (linha as unknown as Veiculo | undefined) ?? null;
  },

  existePlaca(placa: string, ignorarId?: number): boolean {
    const linha = db
      .prepare('SELECT 1 FROM veiculos WHERE placa = ? AND id IS NOT ?')
      .get(placa, ignorarId ?? null);
    return linha !== undefined;
  },

  inserir(dados: VeiculoInput): Veiculo {
    const { marca, modelo, ano, placa, precoCentavos, concessionariaId } = dados;
    const r = db
      .prepare(
        `INSERT INTO veiculos (marca, modelo, ano, placa, preco_centavos, concessionaria_id)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(marca, modelo, ano, placa, precoCentavos, concessionariaId);
    return { id: Number(r.lastInsertRowid), ...dados };
  },

  atualizar(id: number, dados: Partial<Veiculo>): Veiculo | null {
    const atual = this.buscarPorId(id);
    if (!atual) return null;
    const novo: Veiculo = { ...atual, ...dados, id };
    db.prepare(
      `UPDATE veiculos SET marca = ?, modelo = ?, ano = ?, placa = ?,
       preco_centavos = ?, concessionaria_id = ? WHERE id = ?`,
    ).run(novo.marca, novo.modelo, novo.ano, novo.placa, novo.precoCentavos, novo.concessionariaId, id);
    return novo;
  },

  remover(id: number): boolean {
    const r = db.prepare('DELETE FROM veiculos WHERE id = ?').run(id);
    return r.changes > 0;
  },
};
