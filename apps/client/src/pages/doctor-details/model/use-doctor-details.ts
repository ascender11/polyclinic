import { useEffect, useState } from 'react';

import type { Doctor } from '@/entities/doctor';
import { doctorService } from '@/entities/doctor';

interface DoctorDetailsState {
  doctor: Doctor | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: DoctorDetailsState = {
  doctor: null,
  isLoading: true,
  error: null,
};

export const useDoctorDetails = (id: string | undefined) => {
  const [state, setState] = useState(initialState);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    const fetchDoctor = async () => {
      const doctorId = Number(id);

      if (!Number.isInteger(doctorId) || doctorId <= 0) {
        setState({
          doctor: null,
          isLoading: false,
          error: 'Некорректный идентификатор врача',
        });

        return;
      }

      setState({
        doctor: null,
        isLoading: true,
        error: null,
      });

      try {
        const doctor = await doctorService.getById(doctorId);

        if (isActive) {
          setState({
            doctor,
            isLoading: false,
            error: null,
          });
        }
      } catch {
        if (isActive) {
          setState({
            doctor: null,
            isLoading: false,
            error: 'Не удалось загрузить профиль врача',
          });
        }
      }
    };

    void fetchDoctor();

    return () => {
      isActive = false;
    };
  }, [id, refreshKey]);

  const retry = () => {
    setRefreshKey((current) => current + 1);
  };

  return {
    ...state,
    retry,
  };
};
