import type { Diagnosis } from '@/entities/diagnosis';

import { PAGE_SIZES } from '@/shared/lib/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { PageSizeSelect, Pagination } from '@/shared/ui/pagination';
import { SearchInput } from '@/shared/ui/search-input';

import { useDiagnosesList } from '../model/use-diagnoses-list';
import { useDiagnosesParams } from '../model/use-diagnoses-params';
import { DiagnosesTable } from './DiagnosesTable';

interface DiagnosesTableWidgetProps {
  deletingId: number | null;
  onEditDiagnosis: (diagnosis: Diagnosis) => void;
  onDeleteDiagnosis: (diagnosis: Diagnosis) => Promise<boolean>;
}

export const DiagnosesTableWidget = ({ deletingId, onEditDiagnosis, onDeleteDiagnosis }: DiagnosesTableWidgetProps) => {
  const { search, page, limit, updateSearch, updateLimit, setPage } = useDiagnosesParams();

  const { diagnoses, total, totalPages, isLoading, error, retry } = useDiagnosesList({
    page,
    limit,
    search: search || undefined,
  });

  const handleDelete = async (diagnosis: Diagnosis) => {
    const deleted = await onDeleteDiagnosis(diagnosis);

    if (deleted) {
      retry();
    }
  };

  return (
    <section className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Список диагнозов</CardTitle>
          <CardDescription>Поиск по кодам и названиям диагнозов</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col items-stretch gap-3 sm:flex-row">
            <div className="min-w-0 flex-1">
              <SearchInput value={search} onChange={updateSearch} placeholder="Поиск по коду или названию..." />
            </div>

            <div className="sm:self-stretch">
              <PageSizeSelect value={limit} options={PAGE_SIZES} onChange={updateLimit} />
            </div>
          </div>
        </CardContent>
      </Card>

      <DiagnosesTable
        diagnoses={diagnoses}
        isLoading={isLoading}
        error={error}
        deletingId={deletingId}
        onRetry={retry}
        onEdit={onEditDiagnosis}
        onDelete={handleDelete}
      />

      <Pagination page={page} totalPages={totalPages} total={total} isLoading={isLoading} onPageChange={setPage} />
    </section>
  );
};
