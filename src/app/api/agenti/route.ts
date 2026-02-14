// API Routes - Agenti
// Clean Architecture: Presentation → Application → Domain

import { NextRequest, NextResponse } from 'next/server';
import { AgenteRepository } from '@/infrastructure/database/AgenteRepository';
import {
  CreaAgenteUseCase,
  ListaAgentiUseCase,
  GetAgenteUseCase,
  ModificaAgenteUseCase,
  EliminaAgenteUseCase,
  CambiaStatoAgenteUseCase,
} from '@/application/usecases/AgenteUseCases';
import { CreaAgenteSchema, ModificaAgenteSchema, CambiaStatoSchema, createErrorResponse } from '@/presentation/validation/schemas';

const repository = new AgenteRepository();

// GET /api/agenti - Lista tutti gli agenti
export async function GET() {
  try {
    const useCase = new ListaAgentiUseCase(repository);
    const agenti = await useCase.execute();

    return NextResponse.json({
      success: true,
      data: agenti,
    });
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 500 }
    );
  }
}

// POST /api/agenti - Crea un nuovo agente
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validazione con Zod
    const result = CreaAgenteSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        createErrorResponse(result.error.errors[0].message, 'VALIDATION_ERROR'),
        { status: 400 }
      );
    }

    const useCase = new CreaAgenteUseCase(repository);
    const agente = await useCase.execute(result.data);

    return NextResponse.json(
      { success: true, data: agente },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 400 }
    );
  }
}

// PUT /api/agenti - Modifica un agente
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    // Validazione con Zod
    const result = ModificaAgenteSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        createErrorResponse(result.error.errors[0].message, 'VALIDATION_ERROR'),
        { status: 400 }
      );
    }

    const { id, ...data } = result.data;

    // Se è un cambio di stato
    if (data.stato) {
      const statoResult = CambiaStatoSchema.safeParse({ id, stato: data.stato });
      if (!statoResult.success) {
        return NextResponse.json(
          createErrorResponse(statoResult.error.errors[0].message, 'VALIDATION_ERROR'),
          { status: 400 }
        );
      }
      
      const useCase = new CambiaStatoAgenteUseCase(repository);
      const agente = await useCase.execute(id, data.stato);

      if (!agente) {
        return NextResponse.json(
          createErrorResponse('Agente non trovato', 'NOT_FOUND'),
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: agente });
    }

    // Modifica generica
    const useCase = new ModificaAgenteUseCase(repository);
    const agente = await useCase.execute(id, data);

    if (!agente) {
      return NextResponse.json(
        createErrorResponse('Agente non trovato', 'NOT_FOUND'),
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: agente });
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 400 }
    );
  }
}

// DELETE /api/agenti - Elimina un agente
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        createErrorResponse('ID obbligatorio', 'VALIDATION_ERROR'),
        { status: 400 }
      );
    }

    const useCase = new EliminaAgenteUseCase(repository);
    const deleted = await useCase.execute(id);

    if (!deleted) {
      return NextResponse.json(
        createErrorResponse('Agente non trovato', 'NOT_FOUND'),
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 400 }
    );
  }
}
