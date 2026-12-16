import { db } from '../db.ts';

export type Concessionaria = {
  id: number;
  nome: string;
  cnpj: string;
  cidade: string;
};

export type ConcessionariaInput = Omit<Concessionaria, 'id'>;

const SELECT = 'SELECT id, nome, cnpj, cidade FROM concessionarias';

export const concessionariaModel = {
  listar(): Concessionaria[] {
    return db.prepare(`${SELECT} ORDER BY id`).all() as unknown as Concessionaria[];
  },

  buscarPorId(id: number): Concessionaria | null {
    const linha = db.prepare(`${SELECT} WHERE id = ?`).get(id);
    return (linha as unknown as Concessionaria | undefined) ?? null;
  },

  // ignorarId: na atualização, a própria concessionária não conta como duplicata
  existeCnpj(cnpj: string, ignorarId?: number): boolean {
    const linha = db
      .prepare('SELECT 1 FROM concessionarias WHERE cnpj = ? AND id IS NOT ?')
      .get(cnpj, ignorarId ?? null);
    return linha !== undefined;
  },

  inserir({ nome, cnpj, cidade }: ConcessionariaInput): Concessionaria {
    const r = db
      .prepare('INSERT INTO concessionarias (nome, cnpj, cidade) VALUES (?, ?, ?)')
      .run(nome, cnpj, cidade);
    return { id: Number(r.lastInsertRowid), nome, cnpj, cidade };
  },

  atualizar(id: number, dados: Partial<Concessionaria>): Concessionaria | null {
    const atual = this.buscarPorId(id);
    if (!atual) return null;
    const { nome, cnpj, cidade } = { ...atual, ...dados };
    db.prepare('UPDATE concessionarias SET nome = ?, cnpj = ?, cidade = ? WHERE id = ?')
      .run(nome, cnpj, cidade, id);
    return { id, nome, cnpj, cidade }; // o id nunca muda
  },

  remover(id: number): boolean {
    const r = db.prepare('DELETE FROM concessionarias WHERE id = ?').run(id);
    return r.changes > 0; // true = removeu
  },
};
