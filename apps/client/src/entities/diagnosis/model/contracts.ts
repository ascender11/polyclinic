import { z } from 'zod';

export const DiagnosisSchema = z.object({
  id: z.number().int().positive(),
  code: z.string(),
  name: z.string(),
});

export const CreateDiagnosisSchema = z.object({
  code: z.string().trim().min(1).max(30),
  name: z.string().trim().min(2).max(160),
});

export const UpdateDiagnosisSchema = CreateDiagnosisSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided',
});

export const FindDiagnosesQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  sortBy: z.enum(['id', 'code', 'name']).default('id'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
  code: z.string().trim().optional(),
  name: z.string().trim().optional(),
  search: z.string().trim().optional(),
});

export const DiagnosisExistsSchema = z.object({
  exists: z.boolean(),
});
