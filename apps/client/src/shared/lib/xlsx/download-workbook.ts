import * as XLSX from 'xlsx';

export const downloadWorkbook = (workbook: XLSX.WorkBook, fileName: string) => {
  XLSX.writeFile(workbook, fileName);
};
