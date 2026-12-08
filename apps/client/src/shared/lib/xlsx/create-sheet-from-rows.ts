import * as XLSX from 'xlsx';

export const createSheetFromRows = (rows: unknown[][], columnWidths: number[], mergeTitle = false) => {
  const worksheet = XLSX.utils.aoa_to_sheet(rows);

  worksheet['!cols'] = columnWidths.map((wch) => ({ wch }));

  if (mergeTitle) {
    worksheet['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: columnWidths.length - 1 } }];
  }

  return worksheet;
};
