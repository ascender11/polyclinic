import type { Appointment } from '@/entities/appointment';

export type AnalyticsPeriod = 3 | 6 | 12;
export interface AnalyticsData {
  months: string[];
  appointmentsByMonth: number[];
  diagnoses: {
    name: string;
    count: number;
  }[];
  totalAppointments: number;
}

export const buildAnalyticsData = (
  appointments: Appointment[],
  period: AnalyticsPeriod,
  currentDate = new Date()
): AnalyticsData => {
  const firstMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - period + 1, 1);
  const endDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate(), 23, 59, 59, 999);

  const filteredAppointments = appointments.filter((appointment) => {
    const date = appointment.visitDate;

    return date >= firstMonth && date <= endDate;
  });

  const months = Array.from({ length: period }, (_, index) => {
    const date = new Date(firstMonth.getFullYear(), firstMonth.getMonth() + index, 1);

    return date.toLocaleDateString('ru-RU', {
      month: 'long',
      year: 'numeric',
    });
  });

  const appointmentsByMonth = Array.from({ length: period }, () => 0);

  const diagnosesMap = new Map<string, number>();

  for (const appointment of filteredAppointments) {
    const monthIndex =
      (appointment.visitDate.getFullYear() - firstMonth.getFullYear()) * 12 +
      appointment.visitDate.getMonth() -
      firstMonth.getMonth();

    if (monthIndex >= 0 && monthIndex < period) {
      appointmentsByMonth[monthIndex] += 1;
    }

    const diagnosisName = appointment.diagnosis.name;
    diagnosesMap.set(diagnosisName, (diagnosesMap.get(diagnosisName) ?? 0) + 1);
  }

  const diagnoses = Array.from(diagnosesMap, ([name, count]) => ({
    name,
    count,
  })).sort((a, b) => b.count - a.count);

  return {
    months,
    appointmentsByMonth,
    diagnoses,
    totalAppointments: filteredAppointments.length,
  };
};
