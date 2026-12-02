import { useEffect, useState } from 'react';

import type { Diagnosis, FindDiagnosesQuery } from '@/entities/diagnosis';
import { diagnosisService } from '@/entities/diagnosis';

interface DiagnosesListState {
  diagnoses: Diagnosis[];
  total: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: DiagnosesListState = {
  diagnoses: [],
  total: 0,
  totalPages: 0,
  isLoading: true,
  error: null,
};

export const useDiagnosesList = (params: FindDiagnosesQuery) => {
  const [state, setState] = useState(initialState);
  const [refreshKey, setRefreshKey] = useState(0);

  const { page, limit, search } = params;

  useEffect(() => {
    const controller = new AbortController();

    const fetchDiagnoses = async () => {
      setState((prev) => ({
        ...prev,
        isLoading: true,
        error: null,
      }));

      try {
        const response = await diagnosisService.getAll({ page, limit, search }, controller.signal);

        setState({
          diagnoses: response.data,
          total: response.meta.total,
          totalPages: response.meta.totalPages,
          isLoading: false,
          error: null,
        });
      } catch {
        if (controller.signal.aborted) return;

        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: 'Не удалось загрузить список диагнозов',
        }));
      }
    };

    void fetchDiagnoses();

    return () => controller.abort();
  }, [page, limit, search, refreshKey]);

  const retry = () => {
    setRefreshKey((value) => value + 1);
  };

  return {
    ...state,
    retry,
  };
};
