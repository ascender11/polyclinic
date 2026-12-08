import type { TDocumentDefinitions } from 'pdfmake/interfaces';

import type { Appointment } from '@/entities/appointment';

import { formatRuCurrency } from '@/shared/lib/currency';
import { formatRuDate } from '@/shared/lib/date';

export const buildAppointmentsReport = (appointments: Appointment[]): TDocumentDefinitions => {
  const dates = appointments.map((appointment) => appointment.visitDate.getTime()).sort((a, b) => a - b);

  const period =
    dates.length > 0
      ? `${formatRuDate(new Date(dates[0]))} — ${formatRuDate(new Date(dates[dates.length - 1]))}`
      : 'Нет данных';

  const totalCost = appointments.reduce((total, appointment) => total + appointment.cost, 0);

  return {
    info: {
      title: 'Отчёт по записям на приём',
      author: 'Поликлиника',
    },
    pageSize: 'A4',
    pageOrientation: 'landscape',
    pageMargins: [30, 40, 30, 40],
    content: [
      {
        text: 'ОТЧЁТ ПО ЗАПИСЯМ НА ПРИЁМ',
        style: 'header',
        alignment: 'center',
      },
      {
        text: `Период: ${period}`,
        margin: [0, 10, 0, 4],
      },
      {
        text: `Дата формирования: ${formatRuDate(new Date())}`,
      },
      {
        text: `Количество приёмов: ${appointments.length}`,
        margin: [0, 4, 0, 0],
      },
      {
        text: `Общая стоимость: ${formatRuCurrency(totalCost)}`,
        margin: [0, 4, 0, 15],
      },
      {
        table: {
          headerRows: 1,
          widths: [35, 65, '*', '*', 75, '*', 85],
          body: [
            ['№', 'Талон', 'Пациент', 'Врач', 'Дата приёма', 'Диагноз', 'Стоимость'],
            ...appointments.map((appointment, index) => [
              index + 1,
              appointment.ticketNumber,
              appointment.patient.fullName,
              appointment.doctor.fullName,
              formatRuDate(appointment.visitDate),
              appointment.diagnosis.name,
              formatRuCurrency(appointment.cost),
            ]),
          ],
        },
        layout: 'lightHorizontalLines',
        fontSize: 8,
      },
    ],
    styles: {
      header: {
        fontSize: 16,
        bold: true,
      },
    },
    defaultStyle: {
      fontSize: 9,
    },
  };
};
