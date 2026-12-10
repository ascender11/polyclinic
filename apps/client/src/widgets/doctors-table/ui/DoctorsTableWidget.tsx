import type { Doctor } from '@/entities/doctor';
import { DoctorCategorySelect } from '@/entities/doctor';

import { PAGE_SIZES } from '@/shared/lib/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { PageSizeSelect, Pagination } from '@/shared/ui/pagination';
import { SearchInput } from '@/shared/ui/search-input';

import { useDoctorsList } from '../model/use-doctors-list';
import { useDoctorsParams } from '../model/use-doctors-params';
import { DoctorsTable } from './DoctorsTable';

interface DoctorsTableWidgetProps {
  deletingId: number | null;
  onEditDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (doctor: Doctor) => Promise<boolean>;
}

export const DoctorsTableWidget = ({ deletingId, onEditDoctor, onDeleteDoctor }: DoctorsTableWidgetProps) => {
  const { search, category, page, limit, updateSearch, updateCategory, updateLimit, setPage } = useDoctorsParams();

  const { doctors, total, totalPages, isLoading, error, retry } = useDoctorsList({
    page,
    limit,
    search: search || undefined,
    category: category || undefined,
  });

  const handleDelete = async (doctor: Doctor) => {
    const deleted = await onDeleteDoctor(doctor);

    if (deleted) {
      retry();
    }
  };

  return (
    <section className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Список врачей</CardTitle>
          <CardDescription>Поиск и фильтрация медицинского персонала</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <SearchInput value={search} onChange={updateSearch} placeholder="Поиск по ФИО или специальности..." />
            </div>

            <div className="sm:self-stretch">
              <DoctorCategorySelect value={category} onChange={updateCategory} />
            </div>

            <div className="sm:self-stretch">
              <PageSizeSelect value={limit} options={PAGE_SIZES} onChange={updateLimit} />
            </div>
          </div>
        </CardContent>
      </Card>

      <DoctorsTable
        doctors={doctors}
        isLoading={isLoading}
        error={error}
        deletingId={deletingId}
        onRetry={retry}
        onEdit={onEditDoctor}
        onDelete={handleDelete}
      />

      <Pagination page={page} totalPages={totalPages} total={total} isLoading={isLoading} onPageChange={setPage} />
    </section>
  );
};
