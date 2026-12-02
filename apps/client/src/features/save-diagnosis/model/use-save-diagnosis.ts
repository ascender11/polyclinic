import { isAxiosError } from 'axios';
import { useEffect, useState } from 'react';

import type { Diagnosis } from '@/entities/diagnosis';
import { CreateDiagnosisSchema, diagnosisService } from '@/entities/diagnosis';

interface UseSaveDiagnosisOptions {
  diagnosis: Diagnosis | null;
  onSaved: (message: string) => void;
}

interface DiagnosisFormValues {
  code: string;
  name: string;
}

type DiagnosisFormErrors = Partial<Record<keyof DiagnosisFormValues, string>>;

const getInitialValues = (diagnosis: Diagnosis | null): DiagnosisFormValues => ({
  code: diagnosis?.code ?? '',
  name: diagnosis?.name ?? '',
});

export const useSaveDiagnosis = ({ diagnosis, onSaved }: UseSaveDiagnosisOptions) => {
  const [values, setValues] = useState<DiagnosisFormValues>(() => getInitialValues(diagnosis));
  const [errors, setErrors] = useState<DiagnosisFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setValues(getInitialValues(diagnosis));
    setErrors({});
    setSubmitError(null);
  }, [diagnosis]);

  const updateField = <K extends keyof DiagnosisFormValues>(field: K, value: DiagnosisFormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(null);
  };

  const submit = async (): Promise<boolean> => {
    const result = CreateDiagnosisSchema.safeParse(values);

    if (!result.success) {
      const nextErrors: DiagnosisFormErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (typeof field === 'string' && field in values && !nextErrors[field as keyof DiagnosisFormValues]) {
          nextErrors[field as keyof DiagnosisFormValues] = issue.message;
        }
      }

      setErrors(nextErrors);
      return false;
    }

    setIsSubmitting(true);
    setErrors({});
    setSubmitError(null);

    try {
      if (diagnosis) {
        await diagnosisService.update(diagnosis.id, result.data);
        onSaved('Данные диагноза успешно обновлены');
      } else {
        await diagnosisService.create(result.data);
        onSaved('Диагноз успешно добавлен');
      }

      return true;
    } catch (error) {
      setSubmitError(
        isAxiosError<{ message?: string }>(error)
          ? error.response?.status === 409
            ? 'Диагноз с таким кодом уже существует.'
            : (error.response?.data?.message ?? 'Не удалось сохранить диагноз.')
          : 'Произошла непредвиденная ошибка.'
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    values,
    errors,
    submitError,
    isSubmitting,
    updateField,
    submit,
  };
};
