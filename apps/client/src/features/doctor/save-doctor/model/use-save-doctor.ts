import { isAxiosError } from 'axios';
import { useState } from 'react';

import type { CreateDoctorInput, Doctor } from '@/entities/doctor';
import { doctorService } from '@/entities/doctor';

interface UseSaveDoctorOptions {
  doctor: Doctor | null;
  onSaved: (message: string) => void;
}

export const useSaveDoctor = ({ doctor, onSaved }: UseSaveDoctorOptions) => {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (values: CreateDoctorInput): Promise<boolean> => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      if (doctor) {
        await doctorService.update(doctor.id, values);
        onSaved('Данные врача успешно обновлены');
      } else {
        await doctorService.create(values);
        onSaved('Врач успешно добавлен');
      }

      return true;
    } catch (error) {
      setSubmitError(
        isAxiosError<{ message?: string }>(error)
          ? (error.response?.data?.message ?? 'Не удалось сохранить данные врача.')
          : 'Произошла непредвиденная ошибка.'
      );

      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submit,
    submitError,
    isSubmitting,
  };
};
