import type { ColumnDef, RowSelectionState } from '@tanstack/react-table';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { ArrowDown, ArrowUp, ArrowUpDown, Pencil } from 'lucide-react';
import { useState } from 'react';

import type { Appointment, FindAppointmentsQuery } from '@/entities/appointment';
import { DeleteAppointmentButton } from '@/features/appointment/delete-appointment';

import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table';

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

  const renderSortHeader = (label: string, field: SortBy) => {
    const isActive = sortBy === field;

    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2"
        onClick={() => onSortingChange(field, isActive && sortOrder === 'asc' ? 'desc' : 'asc')}
      >
        {label}
        {isActive ? sortOrder === 'asc' ? <ArrowUp /> : <ArrowDown /> : <ArrowUpDown />}
      </Button>
    );
  };

  const columns: ColumnDef<Appointment>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          aria-label="Выбрать все записи на странице"
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Выбрать приём №${row.original.ticketNumber}`}
          checked={row.getIsSelected()}
          onCheckedChange={(checked) => row.toggleSelected(checked === true)}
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
          <p className="text-muted-foreground text-xs">{row.original.doctor.specialty}</p>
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
          <p className="text-muted-foreground text-xs">{row.original.diagnosis.code}</p>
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
          <Button type="button" variant="ghost" size="sm" onClick={() => onEdit(row.original)}>
            <Pencil />
            Изменить
          </Button>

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
        <div className="bg-muted flex items-center justify-between rounded-lg border px-4 py-3 text-sm">
          <span className="font-medium">Выбрано записей: {selectedCount}</span>

          <Button type="button" variant="ghost" size="sm" onClick={() => setRowSelection({})}>
            Снять выделение
          </Button>
        </div>
      )}

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id}>
                  {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={columnCount} className="h-32 text-center">
                Загрузка приёмов...
              </TableCell>
            </TableRow>
          ) : error ? (
            <TableRow>
              <TableCell colSpan={columnCount} className="h-32 text-center">
                <div className="flex flex-col items-center gap-3">
                  <p className="text-destructive font-medium">{error}</p>
                  <Button type="button" variant="outline" size="sm" onClick={onRetry}>
                    Попробовать снова
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ) : table.getRowModel().rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columnCount} className="h-32 text-center">
                Приёмы не найдены
              </TableCell>
            </TableRow>
          ) : (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? 'selected' : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
