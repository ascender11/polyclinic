import { isAxiosError } from 'axios';
import { useState } from 'react';

import type { Diagnosis } from '@/entities/diagnosis';
import { diagnosisService } from '@/entities/diagnosis';

interface UseDeleteDiagnosisOptions {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

export const useDeleteDiagnosis = ({ onSuccess, onError }: UseDeleteDiagnosisOptions) => {
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const remove = async (diagnosis: Diagnosis): Promise<boolean> => {
    const confirmed = window.confirm(`Удалить диагноз «${diagnosis.name}» (${diagnosis.code})?`);

    if (!confirmed) {
      return false;
    }

    setDeletingId(diagnosis.id);

    try {
      await diagnosisService.delete(diagnosis.id);

      onSuccess(`Диагноз «${diagnosis.name}» успешно удалён`);

      return true;
    } catch (error) {
      const message = isAxiosError<{ message?: string }>(error)
        ? error.response?.status === 409
          ? 'Нельзя удалить диагноз, который используется в приёмах.'
          : (error.response?.data?.message ?? 'Не удалось удалить диагноз.')
        : 'Произошла непредвиденная ошибка.';

      onError(message);

      return false;
    } finally {
      setDeletingId(null);
    }
  };

  return {
    deletingId,
    remove,
  };
};
