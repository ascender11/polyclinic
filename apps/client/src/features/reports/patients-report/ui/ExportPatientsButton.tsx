import { useState } from 'react';

import { Button } from '@/shared/ui/button';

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
      <Button type="button" variant="outline" onClick={handleExport} disabled={isExporting}>
        {isExporting ? 'Формирование...' : 'Экспорт в Excel'}
      </Button>

      {error && <span className="text-destructive text-xs">{error}</span>}
    </div>
  );
};
