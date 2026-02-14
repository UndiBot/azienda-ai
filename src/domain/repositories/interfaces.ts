// Domain Repositories - Interfacce
// Clean Architecture: Domain Layer
// Queste sono astrazioni - le implementa Infrastructure

import type { AgenteProps } from '../entities/Agente';
import type { ProgettoProps } from '../entities/Progetto';
import type { TaskProps } from '../entities/Task';
import type { CompanyProps } from '../entities/Company';

export interface IAgenteRepository {
  create(data: AgenteProps): Promise<AgenteProps>;
  findById(id: string): Promise<AgenteProps | null>;
  findAll(): Promise<AgenteProps[]>;
  update(id: string, data: Partial<AgenteProps>): Promise<AgenteProps | null>;
  delete(id: string): Promise<boolean>;
}

export interface IProgettoRepository {
  create(data: ProgettoProps): Promise<ProgettoProps>;
  findById(id: string): Promise<ProgettoProps | null>;
  findAll(): Promise<ProgettoProps[]>;
  update(id: string, data: Partial<ProgettoProps>): Promise<ProgettoProps | null>;
  delete(id: string): Promise<boolean>;
}

export interface ITaskRepository {
  create(data: TaskProps): Promise<TaskProps>;
  findById(id: string): Promise<TaskProps | null>;
  findAll(): Promise<TaskProps[]>;
  findByProgetto(progettoId: string): Promise<TaskProps[]>;
  findByAgente(agenteId: string): Promise<TaskProps[]>;
  update(id: string, data: Partial<TaskProps>): Promise<TaskProps | null>;
  delete(id: string): Promise<boolean>;
}

export interface ICompanyRepository {
  get(): Promise<CompanyProps | null>;
  upsert(data: CompanyProps): Promise<CompanyProps>;
  toggle(): Promise<boolean>;
}
