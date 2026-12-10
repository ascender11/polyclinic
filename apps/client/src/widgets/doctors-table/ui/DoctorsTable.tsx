import { Pencil } from 'lucide-react';
import { Link } from 'react-router';

import type { Doctor } from '@/entities/doctor';
import { DoctorCategoryBadge } from '@/entities/doctor';
import { DeleteDoctorButton } from '@/features/doctor/delete-doctor';

import { Button } from '@/shared/ui/button';
import type { DataTableColumn } from '@/shared/ui/data-table';
import { DataTable } from '@/shared/ui/data-table';

interface DoctorsTableProps {
  doctors: Doctor[];
  isLoading: boolean;
  error: string | null;
  deletingId: number | null;
  onRetry: () => void;
  onEdit: (doctor: Doctor) => void;
  onDelete: (doctor: Doctor) => void;
}

export const DoctorsTable = ({
  doctors,
  isLoading,
  error,
  deletingId,
  onRetry,
  onEdit,
  onDelete,
}: DoctorsTableProps) => {
  const columns: DataTableColumn<Doctor>[] = [
    {
      key: 'fullName',
      header: 'Врач',
      cell: (doctor) => (
        <Link to={`/doctors/${doctor.id}`} className="text-primary font-medium transition hover:underline">
          {doctor.fullName}
        </Link>
      ),
      cellClassName: 'text-foreground',
    },
    {
      key: 'specialty',
      header: 'Специальность',
      cell: (doctor) => doctor.specialty,
    },
    {
      key: 'category',
      header: 'Категория',
      cell: (doctor) => <DoctorCategoryBadge category={doctor.category} />,
    },
    {
      key: 'actions',
      header: 'Действия',
      cell: (doctor) => (
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(doctor)}>
            <Pencil />
            Изменить
          </Button>

          <DeleteDoctorButton isDeleting={deletingId === doctor.id} onDelete={() => onDelete(doctor)} />
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={doctors}
      getRowKey={(doctor) => doctor.id}
      isLoading={isLoading}
      error={error}
      onRetry={onRetry}
      loadingText="Загрузка врачей..."
      emptyText="Врачи не найдены"
    />
  );
};
