import { useState } from 'react';

import { exportPatientsReport } from '../model/export-patients-report';

export const ExportPatientsButton = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    setIsExporting(true);
    setError(null);

    try {
      await exportPatientsReport();
    } catch {
      setError('Не удалось сформировать отчёт');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleExport}
        disabled={isExporting}
        className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isExporting ? 'Формирование...' : 'Экспорт в Excel'}
      </button>

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
};
