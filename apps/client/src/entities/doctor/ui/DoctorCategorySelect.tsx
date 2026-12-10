import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

import { doctorCategories, doctorCategoryConfig, isDoctorCategory } from '../model/category';
import type { DoctorCategory } from '../model/types';

interface DoctorCategorySelectProps {
  value: DoctorCategory | '';
  onChange: (value: DoctorCategory | '') => void;
}

export const DoctorCategorySelect = ({ value, onChange }: DoctorCategorySelectProps) => (
  <Select
    value={value || 'all'}
    onValueChange={(value) => onChange(value === 'all' || !value || !isDoctorCategory(value) ? '' : value)}
  >
    <SelectTrigger className="h-full! w-full sm:w-52">
      <SelectValue placeholder="Все категории" />
    </SelectTrigger>

    <SelectContent>
      <SelectItem value="all">Все категории</SelectItem>
      {doctorCategories.map((category) => (
        <SelectItem key={category} value={category}>
          {doctorCategoryConfig[category].label}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
