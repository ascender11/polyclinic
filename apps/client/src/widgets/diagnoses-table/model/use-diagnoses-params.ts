import { useListParams } from '@/shared/lib/hooks';

export const useDiagnosesParams = () => {
  const { searchParams, update, ...listParams } = useListParams();

  return {
    ...listParams,
    updateSearch: (value: string) => update({ search: value }, { resetPage: true }),
  };
};
