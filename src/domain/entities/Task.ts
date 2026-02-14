// Domain Entities - Task
// Clean Architecture: Domain Layer

export type PrioritaTask = 'bassa' | 'media' | 'alta' | 'critica';
export type StatoTask = 'todo' | 'in_progress' | 'review' | 'done';

export interface TaskProps {
  id?: string;
  titolo: string;
  descrizione: string;
  stato?: StatoTask;
  priorita?: PrioritaTask;
  tags?: string[];
  progettoId: string;
  assegnatoId?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Task {
  readonly id: string;
  titolo: string;
  descrizione: string;
  stato: StatoTask;
  priorita: PrioritaTask;
  tags: string[];
  readonly progettoId: string;
  assegnatoId: string | null;
  readonly createdAt: Date;
  updatedAt: Date;

  constructor(props: TaskProps) {
    this.id = props.id || crypto.randomUUID();
    this.titolo = props.titolo;
    this.descrizione = props.descrizione;
    this.stato = props.stato || 'todo';
    this.priorita = props.priorita || 'media';
    this.tags = props.tags || [];
    this.progettoId = props.progettoId;
    this.assegnatoId = props.assegnatoId || null;
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
  }

  // Domain Methods
  assegna(agenteId: string): void {
    this.assegnatoId = agenteId;
    this.updatedAt = new Date();
  }

  rimuoviAssegnazione(): void {
    this.assegnatoId = null;
    this.updatedAt = new Date();
  }

  inizia(): void {
    this.stato = 'in_progress';
    this.updatedAt = new Date();
  }

  inReview(): void {
    this.stato = 'review';
    this.updatedAt = new Date();
  }

  completa(): void {
    this.stato = 'done';
    this.updatedAt = new Date();
  }

  impostaPriorita(priorita: PrioritaTask): void {
    this.priorita = priorita;
    this.updatedAt = new Date();
  }

  aggiungiTag(tag: string): void {
    if (!this.tags.includes(tag)) {
      this.tags.push(tag);
      this.updatedAt = new Date();
    }
  }

  toJSON() {
    return {
      id: this.id,
      titolo: this.titolo,
      descrizione: this.descrizione,
      stato: this.stato,
      priorita: this.priorita,
      tags: this.tags,
      progettoId: this.progettoId,
      assegnatoId: this.assegnatoId,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
