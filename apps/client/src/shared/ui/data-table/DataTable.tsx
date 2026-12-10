import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/button';
import { Spinner } from '@/shared/ui/spinner';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  cellClassName?: string;
  wrap?: boolean;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string | number;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  loadingText?: string;
  emptyText?: string;
}

export const DataTable = <T,>({
  columns,
  rows,
  getRowKey,
  isLoading,
  error,
  onRetry,
  loadingText = 'Загрузка...',
  emptyText = 'Ничего не найдено',
}: DataTableProps<T>) => {
  const renderStatus = (content: ReactNode) => (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={columns.length} className="px-6 py-16 text-center whitespace-normal">
        {content}
      </TableCell>
    </TableRow>
  );

  const renderBody = () => {
    if (isLoading) {
      return renderStatus(
        <div className="flex items-center justify-center gap-3 text-slate-500">
          <Spinner className="size-5 text-blue-600" />
          {loadingText}
        </div>
      );
    }

    if (error) {
      return renderStatus(
        <div>
          <p className="font-medium text-red-600">{error}</p>

          <Button type="button" variant="link" size="sm" onClick={onRetry} className="mt-3">
            Попробовать снова
          </Button>
        </div>
      );
    }

    if (rows.length === 0) {
      return renderStatus(<span className="text-slate-500">{emptyText}</span>);
    }

    return rows.map((row) => (
      <TableRow key={getRowKey(row)} className="hover:bg-slate-50/80">
        {columns.map((column) => (
          <TableCell
            key={column.key}
            className={`px-6 py-4 ${column.wrap ? 'whitespace-normal' : 'whitespace-nowrap'} ${column.cellClassName ?? 'text-slate-600'}`}
          >
            {column.cell(row)}
          </TableCell>
        ))}
      </TableRow>
    ));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Table>
        <TableHeader className="bg-slate-50/80">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead key={column.key} className="px-6 py-4 font-semibold text-slate-600">
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-slate-100">{renderBody()}</TableBody>
      </Table>
    </div>
  );
};
