import { axiosInstance, PaginatedResponseSchema } from '@/shared/api';

import {
  CreateDiagnosisSchema,
  DiagnosisExistsSchema,
  DiagnosisSchema,
  FindDiagnosesQuerySchema,
  UpdateDiagnosisSchema,
} from '../model/contracts';
import type { CreateDiagnosisInput, FindDiagnosesQuery, UpdateDiagnosisInput } from '../model/types';

export const diagnosisService = {
  async getAll(params: FindDiagnosesQuery = {}, signal?: AbortSignal) {
    const query = FindDiagnosesQuerySchema.parse(params);

    const { data } = await axiosInstance.get('/diagnoses', {
      params: query,
      signal,
    });

    return PaginatedResponseSchema(DiagnosisSchema).parse(data);
  },

  async getById(id: number) {
    const { data } = await axiosInstance.get(`/diagnoses/${id}`);

    return DiagnosisSchema.parse(data);
  },

  async exists(id: number) {
    const { data } = await axiosInstance.get(`/diagnoses/${id}/exists`);

    return DiagnosisExistsSchema.parse(data);
  },

  async create(input: CreateDiagnosisInput) {
    const payload = CreateDiagnosisSchema.parse(input);

    const { data } = await axiosInstance.post('/diagnoses', payload);

    return DiagnosisSchema.parse(data);
  },

  async update(id: number, input: UpdateDiagnosisInput) {
    const payload = UpdateDiagnosisSchema.parse(input);

    const { data } = await axiosInstance.patch(`/diagnoses/${id}`, payload);

    return DiagnosisSchema.parse(data);
  },

  async delete(id: number) {
    const { data } = await axiosInstance.delete(`/diagnoses/${id}`);

    return DiagnosisSchema.parse(data);
  },
};
