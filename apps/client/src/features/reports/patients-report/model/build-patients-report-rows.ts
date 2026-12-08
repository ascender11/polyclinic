import { genderLabels, type Patient } from '@/entities/patient';

import { formatRuDate } from '@/shared/lib/date';

export const buildPatientsReportRows = (patients: Patient[]) => {
  return [
    ['РЕЕСТР ПАЦИЕНТОВ'],
    ['Дата формирования', formatRuDate(new Date())],
    ['Количество пациентов', patients.length],
    [],
    ['№', 'Номер медицинской карты', 'ФИО', 'Дата рождения', 'Пол', 'Адрес', 'Скидка (%)'],
    ...patients.map((patient, index) => [
      index + 1,
      patient.medicalCardNumber,
      patient.fullName,
      formatRuDate(patient.birthDate),
      genderLabels[patient.gender],
      patient.address,
      patient.discount,
    ]),
  ];
};
