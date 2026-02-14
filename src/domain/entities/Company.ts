// Domain Entities - Company
// Clean Architecture: Domain Layer

export interface CompanyProps {
  id?: string;
  nome: string;
  isOnline?: boolean;
  updatedAt?: Date;
}

export class Company {
  readonly id: string;
  nome: string;
  isOnline: boolean;
  readonly updatedAt: Date;

  constructor(props: CompanyProps) {
    this.id = props.id || crypto.randomUUID();
    this.nome = props.nome;
    this.isOnline = props.isOnline || false;
    this.updatedAt = props.updatedAt || new Date();
  }

  // Domain Methods
  online(): void {
    this.isOnline = true;
  }

  offline(): void {
    this.isOnline = false;
  }

  toggle(): boolean {
    this.isOnline = !this.isOnline;
    return this.isOnline;
  }

  toJSON() {
    return {
      id: this.id,
      nome: this.nome,
      isOnline: this.isOnline,
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
