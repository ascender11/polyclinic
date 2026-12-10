import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

import type { CreateDoctorInput, Doctor } from '@/entities/doctor';
import { CreateDoctorSchema, doctorCategories, doctorCategoryConfig } from '@/entities/doctor';

import { Button } from '@/shared/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

import { DOCTOR_FORM_LABELS } from '../model/constants';
import { useSaveDoctor } from '../model/use-save-doctor';

interface SaveDoctorDialogProps {
  doctor: Doctor | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export const SaveDoctorDialog = ({ doctor, onClose, onSaved }: SaveDoctorDialogProps) => {
  const { submit, submitError, isSubmitting } = useSaveDoctor({ doctor, onSaved });

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateDoctorInput>({
    resolver: zodResolver(CreateDoctorSchema),
    defaultValues: {
      fullName: doctor?.fullName ?? '',
      specialty: doctor?.specialty ?? '',
      category: doctor?.category ?? 'THIRD',
    },
  });

  const isEditing = doctor !== null;

  const handleSave = async (values: CreateDoctorInput) => {
    const isSaved = await submit(values);

    if (isSaved) {
      onClose();
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !isSubmitting) {
          onClose();
        }
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{isEditing ? DOCTOR_FORM_LABELS.editTitle : DOCTOR_FORM_LABELS.createTitle}</DialogTitle>
          <DialogDescription>Заполните информацию о медицинском специалисте.</DialogDescription>
        </DialogHeader>

        <form className="space-y-5" onSubmit={handleSubmit(handleSave)}>
          <div className="space-y-2">
            <Label htmlFor="doctor-full-name">{DOCTOR_FORM_LABELS.fullName}</Label>
            <Input
              id="doctor-full-name"
              {...register('fullName')}
              placeholder={DOCTOR_FORM_LABELS.fullNamePlaceholder}
              maxLength={120}
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && <p className="text-destructive text-sm">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="doctor-specialty">{DOCTOR_FORM_LABELS.specialty}</Label>
            <Input
              id="doctor-specialty"
              {...register('specialty')}
              placeholder={DOCTOR_FORM_LABELS.specialtyPlaceholder}
              maxLength={100}
              aria-invalid={Boolean(errors.specialty)}
            />
            {errors.specialty && <p className="text-destructive text-sm">{errors.specialty.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="doctor-category">{DOCTOR_FORM_LABELS.category}</Label>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="doctor-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {doctorCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {doctorCategoryConfig[category].label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {submitError && (
            <p role="alert" className="text-destructive text-sm">
              {submitError}
            </p>
          )}

          <DialogFooter className="border-0 bg-transparent p-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              {DOCTOR_FORM_LABELS.cancel}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Сохранение...'
                : isEditing
                  ? DOCTOR_FORM_LABELS.submitEdit
                  : DOCTOR_FORM_LABELS.submitCreate}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
