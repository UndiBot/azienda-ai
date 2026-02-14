// Domain Entities - Progetto
// Clean Architecture: Domain Layer

export type StatoProgetto = 'attivo' | 'pausato' | 'completato';

export interface ProgettoProps {
  id?: string;
  nome: string;
  descrizione: string;
  stato?: StatoProgetto;
  agentiIds?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class Progetto {
  readonly id: string;
  nome: string;
  descrizione: string;
  stato: StatoProgetto;
  agentiIds: string[];
  readonly createdAt: Date;
  updatedAt: Date;

  constructor(props: ProgettoProps) {
    this.id = props.id || crypto.randomUUID();
    this.nome = props.nome;
    this.descrizione = props.descrizione;
    this.stato = props.stato || 'attivo';
    this.agentiIds = props.agentiIds || [];
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
  }

  // Domain Methods
  attiva(): void {
    this.stato = 'attivo';
    this.updatedAt = new Date();
  }

  pausa(): void {
    this.stato = 'pausato';
    this.updatedAt = new Date();
  }

  completa(): void {
    this.stato = 'completato';
    this.updatedAt = new Date();
  }

  aggiungiAgente(agenteId: string): void {
    if (!this.agentiIds.includes(agenteId)) {
      this.agentiIds.push(agenteId);
      this.updatedAt = new Date();
    }
  }

  rimuoviAgente(agenteId: string): void {
    this.agentiIds = this.agentiIds.filter(id => id !== agenteId);
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      nome: this.nome,
      descrizione: this.descrizione,
      stato: this.stato,
      agentiIds: this.agentiIds,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
