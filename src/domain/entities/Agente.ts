// Domain Entities - Agente
// Clean Architecture: Domain Layer

export type RuoloAgente = 'dev' | 'ricercatore' | 'scrittore' | 'design' | 'pm' | 'generico';
export type StatoAgente = 'online' | 'offline' | 'busy' | 'idle';

export interface AgenteProps {
  id?: string;
  nome: string;
  ruolo: RuoloAgente;
  personalita: string;
  skills: string[];
  stato?: StatoAgente;
  taskCorrente?: string | null;
  taskCompletati?: number;
  errori?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Agente {
  readonly id: string;
  nome: string;
  ruolo: RuoloAgente;
  personalita: string;
  skills: string[];
  stato: StatoAgente;
  taskCorrente: string | null;
  taskCompletati: number;
  errori: number;
  readonly createdAt: Date;
  updatedAt: Date;

  constructor(props: AgenteProps) {
    this.id = props.id || crypto.randomUUID();
    this.nome = props.nome;
    this.ruolo = props.ruolo;
    this.personalita = props.personalita;
    this.skills = props.skills;
    this.stato = props.stato || 'offline';
    this.taskCorrente = props.taskCorrente || null;
    this.taskCompletati = props.taskCompletati || 0;
    this.errori = props.errori || 0;
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
  }

  // Domain Methods
  setOnline(): void {
    this.stato = 'online';
    this.updatedAt = new Date();
  }

  setOffline(): void {
    this.stato = 'offline';
    this.taskCorrente = null;
    this.updatedAt = new Date();
  }

  setBusy(taskId: string): void {
    this.stato = 'busy';
    this.taskCorrente = taskId;
    this.updatedAt = new Date();
  }

  setIdle(): void {
    this.stato = 'idle';
    this.taskCorrente = null;
    this.updatedAt = new Date();
  }

  completaTask(): void {
    this.taskCompletati += 1;
    this.taskCorrente = null;
    this.stato = 'idle';
    this.updatedAt = new Date();
  }

  registraErrore(): void {
    this.errori += 1;
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      nome: this.nome,
      ruolo: this.ruolo,
      personalita: this.personalita,
      skills: this.skills,
      stato: this.stato,
      taskCorrente: this.taskCorrente,
      taskCompletati: this.taskCompletati,
      errori: this.errori,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
