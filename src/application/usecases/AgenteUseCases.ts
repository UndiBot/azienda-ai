// Application Use Cases - Agente
// Clean Architecture: Application Layer

import type { IAgenteRepository } from '@/domain/repositories/interfaces';
import type { AgenteProps, RuoloAgente, StatoAgente } from '@/domain/entities/Agente';

export class CreaAgenteUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(data: {
    nome: string;
    ruolo: RuoloAgente;
    personalita: string;
    skills: string[];
  }): Promise<AgenteProps> {
    // Validazione
    if (!data.nome || data.nome.trim().length < 2) {
      throw new Error('Il nome deve avere almeno 2 caratteri');
    }

    if (!data.ruolo) {
      throw new Error('Il ruolo è obbligatorio');
    }

    return this.agenteRepository.create({
      nome: data.nome.trim(),
      ruolo: data.ruolo,
      personalita: data.personalita,
      skills: data.skills,
      stato: 'offline',
    });
  }
}

export class ModificaAgenteUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(id: string, data: Partial<AgenteProps>): Promise<AgenteProps | null> {
    if (!id) {
      throw new Error('ID agente obbligatorio');
    }

    const agente = await this.agenteRepository.findById(id);
    if (!agente) {
      throw new Error('Agente non trovato');
    }

    return this.agenteRepository.update(id, data);
  }
}

export class CambiaStatoAgenteUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(id: string, stato: StatoAgente): Promise<AgenteProps | null> {
    if (!id) {
      throw new Error('ID agente obbligatorio');
    }

    const validi: StatoAgente[] = ['online', 'offline', 'busy', 'idle'];
    if (!validi.includes(stato)) {
      throw new Error('Stato non valido');
    }

    return this.agenteRepository.update(id, { stato });
  }
}

export class EliminaAgenteUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(id: string): Promise<boolean> {
    if (!id) {
      throw new Error('ID agente obbligatorio');
    }

    const agente = await this.agenteRepository.findById(id);
    if (!agente) {
      throw new Error('Agente non trovato');
    }

    return this.agenteRepository.delete(id);
  }
}

export class ListaAgentiUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(): Promise<AgenteProps[]> {
    return this.agenteRepository.findAll();
  }
}

export class GetAgenteUseCase {
  constructor(private readonly agenteRepository: IAgenteRepository) {}

  async execute(id: string): Promise<AgenteProps | null> {
    if (!id) {
      throw new Error('ID agente obbligatorio');
    }

    return this.agenteRepository.findById(id);
  }
}
