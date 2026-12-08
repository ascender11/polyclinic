import { useEffect, useMemo, useState } from 'react';

import type { Appointment } from '@/entities/appointment';
import { appointmentService } from '@/entities/appointment';
import { type AnalyticsPeriod, AppointmentsChart, buildAnalyticsData, DiagnosesChart } from '@/features/analytics';

const PERIOD_OPTIONS: {
  label: string;
  value: AnalyticsPeriod;
}[] = [
  { label: 'Последние 3 месяца', value: 3 },
  { label: 'Последние 6 месяцев', value: 6 },
  { label: 'Последние 12 месяцев', value: 12 },
];

export const AnalyticsPage = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [period, setPeriod] = useState<AnalyticsPeriod>(6);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const loadAppointments = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const firstPage = await appointmentService.getAll({
          page: 1,
          limit: 100,
          sortBy: 'visitDate',
          sortOrder: 'asc',
        });

        const allAppointments = [...firstPage.data];

        for (let page = 2; page <= firstPage.meta.totalPages; page++) {
          const response = await appointmentService.getAll({
            page,
            limit: 100,
            sortBy: 'visitDate',
            sortOrder: 'asc',
          });

          allAppointments.push(...response.data);
        }

        if (isActive) {
          setAppointments(allAppointments);
        }
      } catch {
        if (isActive) {
          setError('Не удалось загрузить данные для аналитики.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadAppointments();

    return () => {
      isActive = false;
    };
  }, []);

  const analytics = useMemo(() => buildAnalyticsData(appointments, period), [appointments, period]);

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Аналитика поликлиники</h2>
          <p className="mt-1 text-sm text-slate-500">Статистика медицинских приёмов и распределение диагнозов</p>
        </div>

        <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
          Период
          <select
            value={period}
            onChange={(event) => setPeriod(Number(event.target.value) as AnalyticsPeriod)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            {PERIOD_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      {isLoading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Загрузка аналитики...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">{error}</div>
      ) : (
        <>
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-medium text-slate-500">Всего приёмов за выбранный период</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{analytics.totalAppointments}</p>
          </section>

          <section className="grid gap-6 xl:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
              <AppointmentsChart labels={analytics.months} values={analytics.appointmentsByMonth} />
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
              {analytics.diagnoses.length > 0 ? (
                <DiagnosesChart diagnoses={analytics.diagnoses} />
              ) : (
                <div className="flex h-80 items-center justify-center text-sm text-slate-500">
                  Нет данных о приёмах за выбранный период
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
};
