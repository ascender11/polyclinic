import { Button } from '@/shared/ui/button';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ page, totalPages, total, isLoading = false, onPageChange }: PaginationProps) => (
  <footer className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <p className="text-sm text-slate-500">
      Всего записей: <span className="font-semibold text-slate-900">{total}</span>
    </p>

    <div className="flex items-center gap-3">
      <Button
        type="button"
        variant="outline"
        size="lg"
        disabled={isLoading || page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-xl"
      >
        Назад
      </Button>

      <span className="min-w-28 text-center text-sm text-slate-500">
        {totalPages === 0 ? 0 : page} из {totalPages}
      </span>

      <Button
        type="button"
        variant="outline"
        size="lg"
        disabled={isLoading || page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="rounded-xl"
      >
        Далее
      </Button>
    </div>
  </footer>
);
