import type { Diagnosis } from '@/entities/diagnosis';

import { PAGE_SIZES } from '@/shared/lib/hooks';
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
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="font-semibold text-slate-900">Список диагнозов</h2>
          <p className="mt-1 text-sm text-slate-500">Поиск по кодам и названиям диагнозов</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <SearchInput value={search} onChange={updateSearch} placeholder="Поиск по коду или названию..." />

          <PageSizeSelect value={limit} options={PAGE_SIZES} onChange={updateLimit} />
        </div>
      </div>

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
