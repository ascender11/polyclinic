import * as XLSX from 'xlsx';

import { createSheetFromRows, downloadWorkbook } from '@/shared/lib/xlsx';

import { fetchAllPatients } from '../api/fetch-all-patients';
import { buildPatientsReportRows } from './build-patients-report-rows';

export const exportPatientsReport = async () => {
  const patients = await fetchAllPatients();
  const rows = buildPatientsReportRows(patients);

  const worksheet = createSheetFromRows(rows, [6, 24, 32, 16, 12, 40, 14], true);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Пациенты');

  downloadWorkbook(workbook, 'реестр-пациентов.xlsx');
};
