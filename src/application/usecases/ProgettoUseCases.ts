// Application Use Cases - Progetto
// Clean Architecture: Application Layer

import type { IProgettoRepository } from '@/domain/repositories/interfaces';
import type { ProgettoProps, StatoProgetto } from '@/domain/entities/Progetto';

export class CreaProgettoUseCase {
  constructor(private readonly progettoRepository: IProgettoRepository) {}

  async execute(data: {
    nome: string;
    descrizione: string;
    stato?: StatoProgetto;
  }): Promise<ProgettoProps> {
    if (!data.nome || data.nome.trim().length < 2) {
      throw new Error('Il nome deve avere almeno 2 caratteri');
    }

    if (!data.descrizione || data.descrizione.trim().length < 5) {
      throw new Error('La descrizione deve avere almeno 5 caratteri');
    }

    return this.progettoRepository.create({
      nome: data.nome.trim(),
      descrizione: data.descrizione.trim(),
      stato: data.stato || 'attivo',
    });
  }
}

export class ModificaProgettoUseCase {
  constructor(private readonly progettoRepository: IProgettoRepository) {}

  async execute(id: string, data: Partial<ProgettoProps>): Promise<ProgettoProps | null> {
    if (!id) {
      throw new Error('ID progetto obbligatorio');
    }

    const progetto = await this.progettoRepository.findById(id);
    if (!progetto) {
      throw new Error('Progetto non trovato');
    }

    return this.progettoRepository.update(id, data);
  }
}

export class EliminaProgettoUseCase {
  constructor(private readonly progettoRepository: IProgettoRepository) {}

  async execute(id: string): Promise<boolean> {
    if (!id) {
      throw new Error('ID progetto obbligatorio');
    }

    const progetto = await this.progettoRepository.findById(id);
    if (!progetto) {
      throw new Error('Progetto non trovato');
    }

    return this.progettoRepository.delete(id);
  }
}

export class ListaProgettiUseCase {
  constructor(private readonly progettoRepository: IProgettoRepository) {}

  async execute(): Promise<ProgettoProps[]> {
    return this.progettoRepository.findAll();
  }
}

export class GetProgettoUseCase {
  constructor(private readonly progettoRepository: IProgettoRepository) {}

  async execute(id: string): Promise<ProgettoProps | null> {
    if (!id) {
      throw new Error('ID progetto obbligatorio');
    }

    return this.progettoRepository.findById(id);
  }
}
