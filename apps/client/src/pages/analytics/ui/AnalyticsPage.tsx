import { useEffect, useMemo, useState } from 'react';

import type { Appointment } from '@/entities/appointment';
import { appointmentService } from '@/entities/appointment';
import { type AnalyticsPeriod, AppointmentsChart, buildAnalyticsData, DiagnosesChart } from '@/features/analytics';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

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
          <h2 className="text-foreground text-2xl font-semibold">Аналитика поликлиники</h2>
          <p className="text-muted-foreground mt-1 text-sm">Статистика медицинских приёмов и распределение диагнозов</p>
        </div>

        <div className="flex flex-col gap-1.5 sm:w-56">
          <span className="text-sm font-medium">Период</span>

          <Select
            value={String(period)}
            onValueChange={(value) => {
              if (value) {
                setPeriod(Number(value) as AnalyticsPeriod);
              }
            }}
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {PERIOD_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={String(option.value)}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </section>

      {isLoading ? (
        <Card>
          <CardContent className="text-muted-foreground py-8 text-center text-sm">Загрузка аналитики...</CardContent>
        </Card>
      ) : error ? (
        <Card className="border-destructive/30">
          <CardContent className="text-destructive py-6 text-sm">{error}</CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardDescription>Всего приёмов за выбранный период</CardDescription>
              <CardTitle className="text-3xl tabular-nums">{analytics.totalAppointments}</CardTitle>
            </CardHeader>
          </Card>

          <section className="grid gap-6 xl:grid-cols-2">
            <Card className="min-w-0">
              <CardContent className="p-5">
                <AppointmentsChart labels={analytics.months} values={analytics.appointmentsByMonth} />
              </CardContent>
            </Card>

            <Card className="min-w-0">
              <CardContent className="p-5">
                {analytics.diagnoses.length > 0 ? (
                  <DiagnosesChart diagnoses={analytics.diagnoses} />
                ) : (
                  <div className="text-muted-foreground flex h-80 items-center justify-center text-sm">
                    Нет данных о приёмах за выбранный период
                  </div>
                )}
              </CardContent>
            </Card>
          </section>
        </>
      )}
    </div>
  );
};
