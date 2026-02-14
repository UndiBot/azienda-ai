// Domain Validation - Zod Schemas
// Presentation Layer - Input Validation

import { z } from 'zod';

// ====================
// AGENTE SCHEMAS
// ====================

export const RuoloAgenteSchema = z.enum(['dev', 'ricercatore', 'scrittore', 'design', 'pm', 'generico']);
export type RuoloAgenteInput = z.infer<typeof RuoloAgenteSchema>;

export const StatoAgenteSchema = z.enum(['online', 'offline', 'busy', 'idle']);
export type StatoAgenteInput = z.infer<typeof StatoAgenteSchema>;

export const CreaAgenteSchema = z.object({
  nome: z.string().min(2, 'Nome deve avere almeno 2 caratteri'),
  ruolo: RuoloAgenteSchema,
  personalita: z.string().min(10, 'Personalità troppo corta'),
  skills: z.array(z.string()).default([]),
});

export const ModificaAgenteSchema = CreaAgenteSchema.partial().extend({
  id: z.string().uuid('ID non valido'),
});

export const CambiaStatoSchema = z.object({
  id: z.string().uuid('ID non valido'),
  stato: StatoAgenteSchema,
});

// ====================
// PROGETTO SCHEMAS
// ====================

export const StatoProgettoSchema = z.enum(['attivo', 'pausato', 'completato']);

export const CreaProgettoSchema = z.object({
  nome: z.string().min(2, 'Nome deve avere almeno 2 caratteri'),
  descrizione: z.string().min(5, 'Descrizione troppo corta'),
  stato: StatoProgettoSchema.default('attivo'),
});

// ====================
// TASK SCHEMAS
// ====================

export const PrioritaTaskSchema = z.enum(['bassa', 'media', 'alta', 'critica']);
export const StatoTaskSchema = z.enum(['todo', 'in_progress', 'review', 'done']);

export const CreaTaskSchema = z.object({
  titolo: z.string().min(2, 'Titolo troppo corto'),
  descrizione: z.string().optional(),
  priorita: PrioritaTaskSchema.default('media'),
  progettoId: z.string().uuid('ID progetto non valido'),
  tags: z.array(z.string()).default([]),
});

// ====================
// COMPANY SCHEMAS
// ====================

export const ToggleCompanySchema = z.object({
  nome: z.string().min(2, 'Nome azienda troppo corto').optional(),
});

// ====================
// API RESPONSE TYPES
// ====================

export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// Helper per creare error response
export function createErrorResponse(message: string, code: string = 'BAD_REQUEST'): ApiError {
  return {
    success: false,
    error: { code, message },
  };
}
