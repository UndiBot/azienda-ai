// Infrastructure - Agente Repository Implementation
// Clean Architecture: Infrastructure Layer

import type { IAgenteRepository } from '@/domain/repositories/interfaces';
import type { AgenteProps } from '@/domain/entities/Agente';
import prisma from '@/infrastructure/database/prisma';

export class AgenteRepository implements IAgenteRepository {
  async create(data: AgenteProps): Promise<AgenteProps> {
    const agente = await prisma.agente.create({
      data: {
        nome: data.nome,
        ruolo: data.ruolo,
        personalita: data.personalita,
        skills: JSON.stringify(data.skills),
        stato: data.stato || 'offline',
        taskCorrente: data.taskCorrente,
        taskCompletati: data.taskCompletati || 0,
        errori: data.errori || 0,
      },
    });

    return this.mapToProps(agente);
  }

  async findById(id: string): Promise<AgenteProps | null> {
    const agente = await prisma.agente.findUnique({
      where: { id },
    });

    if (!agente) return null;

    return this.mapToProps(agente);
  }

  async findAll(): Promise<AgenteProps[]> {
    const agenti = await prisma.agente.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return agenti.map(this.mapToProps);
  }

  async update(id: string, data: Partial<AgenteProps>): Promise<AgenteProps | null> {
    const updateData: Record<string, unknown> = {};

    if (data.nome !== undefined) updateData.nome = data.nome;
    if (data.ruolo !== undefined) updateData.ruolo = data.ruolo;
    if (data.personalita !== undefined) updateData.personalita = data.personalita;
    if (data.skills !== undefined) updateData.skills = JSON.stringify(data.skills);
    if (data.stato !== undefined) updateData.stato = data.stato;
    if (data.taskCorrente !== undefined) updateData.taskCorrente = data.taskCorrente;
    if (data.taskCompletati !== undefined) updateData.taskCompletati = data.taskCompletati;
    if (data.errori !== undefined) updateData.errori = data.errori;

    const agente = await prisma.agente.update({
      where: { id },
      data: updateData,
    });

    return this.mapToProps(agente);
  }

  async delete(id: string): Promise<boolean> {
    await prisma.agente.delete({
      where: { id },
    });

    return true;
  }

  private mapToProps(db: {
    id: string;
    nome: string;
    ruolo: string;
    personalita: string;
    skills: string;
    stato: string;
    taskCorrente: string | null;
    taskCompletati: number;
    errori: number;
    createdAt: Date;
    updatedAt: Date;
  }): AgenteProps {
    return {
      id: db.id,
      nome: db.nome,
      ruolo: db.ruolo as AgenteProps['ruolo'],
      personalita: db.personalita,
      skills: JSON.parse(db.skills),
      stato: db.stato as AgenteProps['stato'],
      taskCorrente: db.taskCorrente,
      taskCompletati: db.taskCompletati,
      errori: db.errori,
      createdAt: db.createdAt,
      updatedAt: db.updatedAt,
    };
  }
}
