// API Routes - Company
// Clean Architecture: Presentation → Application → Domain

import { NextResponse } from 'next/server';
import prisma from '@/infrastructure/database/prisma';

export async function GET() {
  try {
    let company = await prisma.company.findFirst();

    // Se non esiste, crealo
    if (!company) {
      company = await prisma.company.create({
        data: {
          nome: 'Azienda AI',
          isOnline: false,
        },
      });
    }

    return NextResponse.json({
      success: true,
      data: company,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { message: (error as Error).message } },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    let company = await prisma.company.findFirst();

    if (!company) {
      company = await prisma.company.create({
        data: {
          nome: 'Azienda AI',
          isOnline: true,
        },
      });
    } else {
      company = await prisma.company.update({
        where: { id: company.id },
        data: { isOnline: !company.isOnline },
      });
    }

    return NextResponse.json({
      success: true,
      data: company,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { message: (error as Error).message } },
      { status: 500 }
    );
  }
}
