import type { Patient } from '@/entities/patient';
import { GenderSelect } from '@/entities/patient';

import { PAGE_SIZES } from '@/shared/lib/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { PageSizeSelect, Pagination } from '@/shared/ui/pagination';
import { SearchInput } from '@/shared/ui/search-input';

import { usePatientsList } from '../model/use-patients-list';
import { usePatientsParams } from '../model/use-patients-params';
import { PatientsTable } from './PatientsTable';

interface PatientsTableWidgetProps {
  deletingId: number | null;
  onEditPatient: (patient: Patient) => void;
  onDeletePatient: (patient: Patient) => Promise<boolean>;
}

export const PatientsTableWidget = ({ deletingId, onEditPatient, onDeletePatient }: PatientsTableWidgetProps) => {
  const { search, gender, page, limit, updateSearch, updateGender, updateLimit, setPage } = usePatientsParams();

  const { patients, total, totalPages, isLoading, error, retry } = usePatientsList({
    page,
    limit,
    search: search || undefined,
    gender: gender || undefined,
  });

  const handleDelete = async (patient: Patient) => {
    const deleted = await onDeletePatient(patient);

    if (deleted) {
      retry();
    }
  };

  return (
    <section className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Список пациентов</CardTitle>
          <CardDescription>Поиск и фильтрация пациентов поликлиники</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <SearchInput
                value={search}
                onChange={updateSearch}
                placeholder="Поиск по ФИО, номеру карты или адресу..."
              />
            </div>

            <div className="sm:self-stretch">
              <GenderSelect value={gender} onChange={updateGender} />
            </div>

            <div className="sm:self-stretch">
              <PageSizeSelect value={limit} options={PAGE_SIZES} onChange={updateLimit} />
            </div>
          </div>
        </CardContent>
      </Card>

      <PatientsTable
        patients={patients}
        isLoading={isLoading}
        error={error}
        deletingId={deletingId}
        onRetry={retry}
        onEdit={onEditPatient}
        onDelete={handleDelete}
      />

      <Pagination page={page} totalPages={totalPages} total={total} isLoading={isLoading} onPageChange={setPage} />
    </section>
  );
};
