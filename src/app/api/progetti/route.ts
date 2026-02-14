// API Routes - Progetti
// Clean Architecture: Presentation → Application → Domain

import { NextRequest, NextResponse } from 'next/server';
import { ProgettoRepository } from '@/infrastructure/database/ProgettoRepository';
import {
  CreaProgettoUseCase,
  ListaProgettiUseCase,
  GetProgettoUseCase,
  ModificaProgettoUseCase,
  EliminaProgettoUseCase,
} from '@/application/usecases/ProgettoUseCases';
import { CreaProgettoSchema, createErrorResponse } from '@/presentation/validation/schemas';
import type { StatoProgetto } from '@/domain/entities/Progetto';

const repository = new ProgettoRepository();

// GET /api/progetti - Lista tutti i progetti
export async function GET() {
  try {
    const useCase = new ListaProgettiUseCase(repository);
    const progetti = await useCase.execute();

    return NextResponse.json({
      success: true,
      data: progetti,
    });
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 500 }
    );
  }
}

// POST /api/progetti - Crea un nuovo progetto
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const result = CreaProgettoSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        createErrorResponse(result.error.errors[0].message, 'VALIDATION_ERROR'),
        { status: 400 }
      );
    }

    const useCase = new CreaProgettoUseCase(repository);
    const progetto = await useCase.execute(result.data);

    return NextResponse.json(
      { success: true, data: progetto },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 400 }
    );
  }
}

// PUT /api/progetti - Modifica un progetto
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        createErrorResponse('ID obbligatorio', 'VALIDATION_ERROR'),
        { status: 400 }
      );
    }

    const useCase = new ModificaProgettoUseCase(repository);
    const progetto = await useCase.execute(body.id, body);

    if (!progetto) {
      return NextResponse.json(
        createErrorResponse('Progetto non trovato', 'NOT_FOUND'),
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: progetto });
  } catch (error) {
    return NextResponse.json(
      createErrorResponse((error as Error).message, 'INTERNAL_ERROR'),
      { status: 400 }
    );
  }
}

// DELETE /api/progetti - Elimina un progetto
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

    const useCase = new EliminaProgettoUseCase(repository);
    const deleted = await useCase.execute(id);

    if (!deleted) {
      return NextResponse.json(
        createErrorResponse('Progetto non trovato', 'NOT_FOUND'),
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
