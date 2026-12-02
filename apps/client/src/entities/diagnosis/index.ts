export { diagnosisService } from './api/api';
export {
  CreateDiagnosisSchema,
  DiagnosisExistsSchema,
  DiagnosisSchema,
  FindDiagnosesQuerySchema,
  UpdateDiagnosisSchema,
} from './model/contracts';
export type {
  CreateDiagnosisInput,
  Diagnosis,
  DiagnosisExists,
  FindDiagnosesQuery,
  UpdateDiagnosisInput,
} from './model/types';
