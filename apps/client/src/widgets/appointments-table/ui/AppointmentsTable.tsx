import type { ColumnDef, RowSelectionState } from '@tanstack/react-table';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useState } from 'react';

import type { Appointment, FindAppointmentsQuery } from '@/entities/appointment';
import { DeleteAppointmentButton } from '@/features/appointment/delete-appointment';

type SortBy = NonNullable<FindAppointmentsQuery['sortBy']>;
type SortOrder = NonNullable<FindAppointmentsQuery['sortOrder']>;

interface AppointmentsTableProps {
  appointments: Appointment[];
  isLoading: boolean;
  error: string | null;
  deletingId: number | null;
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortingChange: (field: SortBy, order: SortOrder) => void;
  onRetry: () => void;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointment: Appointment) => void;
}

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(date);

export const AppointmentsTable = ({
  appointments,
  isLoading,
  error,
  deletingId,
  sortBy,
  sortOrder,
  onSortingChange,
  onRetry,
  onEdit,
  onDelete,
}: AppointmentsTableProps) => {
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  const renderSortHeader = (label: string, field: SortBy) => (
    <button
      type="button"
      onClick={() => onSortingChange(field, sortBy === field && sortOrder === 'asc' ? 'desc' : 'asc')}
      className="inline-flex items-center gap-2 font-semibold text-slate-600 transition hover:text-blue-600"
    >
      {label}
      <span className="text-blue-600">{sortBy === field ? (sortOrder === 'asc' ? '↑' : '↓') : '↕'}</span>
    </button>
  );

  const columns: ColumnDef<Appointment>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <input
          type="checkbox"
          aria-label="Выбрать все записи на странице"
          checked={table.getIsAllPageRowsSelected()}
          onChange={table.getToggleAllPageRowsSelectedHandler()}
          className="size-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          aria-label={`Выбрать приём №${row.original.ticketNumber}`}
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          className="size-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'ticketNumber',
      header: () => renderSortHeader('Талон', 'ticketNumber'),
      cell: ({ row }) => `№ ${row.original.ticketNumber}`,
    },
    {
      accessorKey: 'visitDate',
      header: () => renderSortHeader('Дата посещения', 'visitDate'),
      cell: ({ row }) => formatDate(row.original.visitDate),
    },
    {
      id: 'patient',
      header: 'Пациент',
      cell: ({ row }) => row.original.patient.fullName,
      enableSorting: false,
    },
    {
      id: 'doctor',
      header: 'Врач',
      cell: ({ row }) => (
        <div>
          <p>{row.original.doctor.fullName}</p>
          <p className="text-xs text-slate-400">{row.original.doctor.specialty}</p>
        </div>
      ),
      enableSorting: false,
    },
    {
      id: 'diagnosis',
      header: 'Диагноз',
      cell: ({ row }) => (
        <div>
          <p>{row.original.diagnosis.name}</p>
          <p className="text-xs text-slate-400">{row.original.diagnosis.code}</p>
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'purpose',
      header: () => renderSortHeader('Цель посещения', 'purpose'),
      cell: ({ row }) => row.original.purpose,
    },
    {
      accessorKey: 'cost',
      header: () => renderSortHeader('Стоимость', 'cost'),
      cell: ({ row }) => `${row.original.cost.toLocaleString('ru-RU')} ₽`,
    },
    {
      id: 'actions',
      header: 'Действия',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(row.original)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
          >
            Изменить
          </button>

          <DeleteAppointmentButton
            isDeleting={deletingId === row.original.id}
            onDelete={() => onDelete(row.original)}
          />
        </div>
      ),
      enableSorting: false,
    },
  ];

  const table = useReactTable({
    data: appointments,
    columns,
    getRowId: (appointment) => String(appointment.id),
    getCoreRowModel: getCoreRowModel(),
    enableRowSelection: true,
    manualSorting: true,
    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
  });

  const selectedCount = Object.keys(rowSelection).length;
  const columnCount = table.getAllLeafColumns().length;

  return (
    <div className="space-y-3">
      {selectedCount > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm">
          <span className="font-medium text-blue-700">Выбрано записей: {selectedCount}</span>

          <button
            type="button"
            onClick={() => setRowSelection({})}
            className="font-medium text-blue-600 hover:text-blue-800"
          >
            Снять выделение
          </button>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/80">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id} className="px-6 py-4 font-semibold text-slate-600">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                <tr>
                  <td colSpan={columnCount} className="px-6 py-16 text-center">
                    <div className="flex items-center justify-center gap-3 text-slate-500">
                      <div className="size-5 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
                      Загрузка приёмов...
                    </div>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={columnCount} className="px-6 py-16 text-center">
                    <p className="font-medium text-red-600">{error}</p>
                    <button
                      type="button"
                      onClick={onRetry}
                      className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                      Попробовать снова
                    </button>
                  </td>
                </tr>
              ) : table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columnCount} className="px-6 py-16 text-center text-slate-500">
                    Приёмы не найдены
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className={`transition-colors hover:bg-slate-50/80 ${row.getIsSelected() ? 'bg-blue-50/50' : ''}`}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-6 py-4 align-middle text-slate-600">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
