import { Pencil } from 'lucide-react';

import type { Diagnosis } from '@/entities/diagnosis';
import { DeleteDiagnosisButton } from '@/features/diagnosis/delete-diagnosis';

import { Button } from '@/shared/ui/button';
import type { DataTableColumn } from '@/shared/ui/data-table';
import { DataTable } from '@/shared/ui/data-table';

interface DiagnosesTableProps {
  diagnoses: Diagnosis[];
  isLoading: boolean;
  error: string | null;
  deletingId: number | null;
  onRetry: () => void;
  onEdit: (diagnosis: Diagnosis) => void;
  onDelete: (diagnosis: Diagnosis) => void;
}

export const DiagnosesTable = ({
  diagnoses,
  isLoading,
  error,
  deletingId,
  onRetry,
  onEdit,
  onDelete,
}: DiagnosesTableProps) => {
  const columns: DataTableColumn<Diagnosis>[] = [
    {
      key: 'code',
      header: 'Код',
      cell: (diagnosis) => diagnosis.code,
      cellClassName: 'font-medium text-foreground',
    },
    {
      key: 'name',
      header: 'Название диагноза',
      cell: (diagnosis) => diagnosis.name,
      wrap: true,
    },
    {
      key: 'actions',
      header: 'Действия',
      cell: (diagnosis) => (
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(diagnosis)}>
            <Pencil />
            Изменить
          </Button>

          <DeleteDiagnosisButton isDeleting={deletingId === diagnosis.id} onDelete={() => onDelete(diagnosis)} />
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={diagnoses}
      getRowKey={(diagnosis) => diagnosis.id}
      isLoading={isLoading}
      error={error}
      onRetry={onRetry}
      loadingText="Загрузка диагнозов..."
      emptyText="Диагнозы не найдены"
    />
  );
};
