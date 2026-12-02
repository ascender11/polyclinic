import type { z } from 'zod';

import type {
  CreateDiagnosisSchema,
  DiagnosisExistsSchema,
  DiagnosisSchema,
  FindDiagnosesQuerySchema,
  UpdateDiagnosisSchema,
} from './contracts';

export type Diagnosis = z.infer<typeof DiagnosisSchema>;

export type CreateDiagnosisInput = z.input<typeof CreateDiagnosisSchema>;

export type UpdateDiagnosisInput = z.input<typeof UpdateDiagnosisSchema>;

export type FindDiagnosesQuery = z.input<typeof FindDiagnosesQuerySchema>;

export type DiagnosisExists = z.infer<typeof DiagnosisExistsSchema>;
