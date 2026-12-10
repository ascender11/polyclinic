import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';

import { useDebouncedValue } from '@/shared/lib/hooks';
import { Input } from '@/shared/ui/input';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  delay?: number;
}

export const SearchInput = ({ value, onChange, placeholder = 'Поиск...', delay = 300 }: SearchInputProps) => {
  const [search, setSearch] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const debounced = useDebouncedValue(search.trim(), delay);

  if (value !== prevValue) {
    setPrevValue(value);
    setSearch(value);
  }

  useEffect(() => {
    if (debounced !== value) {
      onChange(debounced);
    }
  }, [debounced]);

  return (
    <div className="relative min-w-0 flex-1">
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2" />

      <Input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={placeholder}
        className="h-10 rounded-xl bg-white pr-4 pl-11 shadow-sm"
      />
    </div>
  );
};
