import type { FindAppointmentsQuery } from '@/entities/appointment';

import { useListParams } from '@/shared/lib/hooks';

type SortBy = NonNullable<FindAppointmentsQuery['sortBy']>;
type SortOrder = NonNullable<FindAppointmentsQuery['sortOrder']>;

const SORT_FIELDS: SortBy[] = [
  'id',
  'ticketNumber',
  'visitDate',
  'purpose',
  'cost',
  'doctorId',
  'patientId',
  'diagnosisId',
];

export const useAppointmentsParams = () => {
  const { searchParams, update, ...listParams } = useListParams();

  const dateFrom = searchParams.get('dateFrom') ?? '';
  const dateTo = searchParams.get('dateTo') ?? '';

  const sortByParam = searchParams.get('sortBy') as SortBy | null;
  const sortBy = sortByParam && SORT_FIELDS.includes(sortByParam) ? sortByParam : 'visitDate';

  const sortOrder: SortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc';

  return {
    ...listParams,
    dateFrom,
    dateTo,
    sortBy,
    sortOrder,
    updateDateFrom: (value: string) => update({ dateFrom: value }, { resetPage: true }),
    updateDateTo: (value: string) => update({ dateTo: value }, { resetPage: true }),
    updateSorting: (field: SortBy, order: SortOrder) =>
      update({ sortBy: field, sortOrder: order }, { resetPage: true }),
  };
};
