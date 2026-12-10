import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

interface PageSizeSelectProps {
  value: number;
  options: readonly number[];
  onChange: (value: number) => void;
}

export const PageSizeSelect = ({ value, options, onChange }: PageSizeSelectProps) => (
  <Select value={String(value)} onValueChange={(value) => value && onChange(Number(value))}>
    <SelectTrigger className="h-full! w-full sm:w-auto">
      <SelectValue />
    </SelectTrigger>

    <SelectContent>
      {options.map((option) => (
        <SelectItem key={option} value={String(option)}>
          {option} записей
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
