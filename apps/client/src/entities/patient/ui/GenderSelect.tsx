import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

import { genderLabels, genders, isGender } from '../model/gender';
import type { Gender } from '../model/types';

interface GenderSelectProps {
  value: Gender | '';
  onChange: (value: Gender | '') => void;
}

export const GenderSelect = ({ value, onChange }: GenderSelectProps) => (
  <Select value={value || 'all'} onValueChange={(value) => onChange(value === 'all' || !isGender(value) ? '' : value)}>
    <SelectTrigger className="h-full! w-full sm:w-52">
      <SelectValue placeholder="Любой пол" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="all">Любой пол</SelectItem>
      {genders.map((gender) => (
        <SelectItem key={gender} value={gender}>
          {genderLabels[gender]}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
);
