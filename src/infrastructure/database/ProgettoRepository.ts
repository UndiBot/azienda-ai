// Infrastructure - Progetto Repository Implementation
// Clean Architecture: Infrastructure Layer

import type { IProgettoRepository } from '@/domain/repositories/interfaces';
import type { ProgettoProps } from '@/domain/entities/Progetto';
import prisma from '@/infrastructure/database/prisma';

export class ProgettoRepository implements IProgettoRepository {
  async create(data: ProgettoProps): Promise<ProgettoProps> {
    const progetto = await prisma.progetto.create({
      data: {
        nome: data.nome,
        descrizione: data.descrizione,
        stato: data.stato || 'attivo',
      },
    });

    return this.mapToProps(progetto);
  }

  async findById(id: string): Promise<ProgettoProps | null> {
    const progetto = await prisma.progetto.findUnique({
      where: { id },
      include: { task: true },
    });

    if (!progetto) return null;

    return this.mapToProps(progetto);
  }

  async findAll(): Promise<ProgettoProps[]> {
    const progetti = await prisma.progetto.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return progetti.map(this.mapToProps);
  }

  async update(id: string, data: Partial<ProgettoProps>): Promise<ProgettoProps | null> {
    const updateData: Record<string, unknown> = {};

    if (data.nome !== undefined) updateData.nome = data.nome;
    if (data.descrizione !== undefined) updateData.descrizione = data.descrizione;
    if (data.stato !== undefined) updateData.stato = data.stato;

    const progetto = await prisma.progetto.update({
      where: { id },
      data: updateData,
    });

    return this.mapToProps(progetto);
  }

  async delete(id: string): Promise<boolean> {
    await prisma.progetto.delete({
      where: { id },
    });

    return true;
  }

  private mapToProps(db: {
    id: string;
    nome: string;
    descrizione: string;
    stato: string;
    createdAt: Date;
    updatedAt: Date;
    task?: unknown[];
  }): ProgettoProps {
    return {
      id: db.id,
      nome: db.nome,
      descrizione: db.descrizione,
      stato: db.stato as ProgettoProps['stato'],
      createdAt: db.createdAt,
      updatedAt: db.updatedAt,
    };
  }
}
