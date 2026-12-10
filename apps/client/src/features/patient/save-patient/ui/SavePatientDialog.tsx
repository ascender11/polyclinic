import type { Gender, Patient } from '@/entities/patient';
import { genderLabels, genders } from '@/entities/patient';

import { Button } from '@/shared/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';

import { PATIENT_FORM_LABELS } from '../model/constants';
import { useSavePatient } from '../model/use-save-patient';

interface SavePatientDialogProps {
  patient: Patient | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export const SavePatientDialog = ({ patient, onClose, onSaved }: SavePatientDialogProps) => {
  const { values, errors, submitError, isSubmitting, updateField, submit } = useSavePatient({
    patient,
    onSaved,
  });

  const isEditing = patient !== null;

  const handleSubmit = async () => {
    const isSaved = await submit();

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
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle>{isEditing ? PATIENT_FORM_LABELS.editTitle : PATIENT_FORM_LABELS.createTitle}</DialogTitle>
          <DialogDescription>Заполните информацию о пациенте.</DialogDescription>
        </DialogHeader>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="patient-card-number">{PATIENT_FORM_LABELS.medicalCardNumber}</Label>
            <Input
              id="patient-card-number"
              value={values.medicalCardNumber}
              onChange={(event) => updateField('medicalCardNumber', event.target.value)}
              placeholder={PATIENT_FORM_LABELS.medicalCardNumberPlaceholder}
              maxLength={30}
              required
              aria-invalid={Boolean(errors.medicalCardNumber)}
            />
            {errors.medicalCardNumber && <p className="text-destructive text-sm">{errors.medicalCardNumber}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="patient-full-name">{PATIENT_FORM_LABELS.fullName}</Label>
            <Input
              id="patient-full-name"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
              placeholder={PATIENT_FORM_LABELS.fullNamePlaceholder}
              maxLength={120}
              required
              aria-invalid={Boolean(errors.fullName)}
            />
            {errors.fullName && <p className="text-destructive text-sm">{errors.fullName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="patient-birth-date">{PATIENT_FORM_LABELS.birthDate}</Label>
            <Input
              id="patient-birth-date"
              type="date"
              value={values.birthDate}
              onChange={(event) => updateField('birthDate', event.target.value)}
              max={new Date().toISOString().slice(0, 10)}
              required
              aria-invalid={Boolean(errors.birthDate)}
            />
            {errors.birthDate && <p className="text-destructive text-sm">{errors.birthDate}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="patient-address">{PATIENT_FORM_LABELS.address}</Label>
            <Input
              id="patient-address"
              value={values.address}
              onChange={(event) => updateField('address', event.target.value)}
              placeholder={PATIENT_FORM_LABELS.addressPlaceholder}
              maxLength={255}
              required
              aria-invalid={Boolean(errors.address)}
            />
            {errors.address && <p className="text-destructive text-sm">{errors.address}</p>}
          </div>

          <div className="space-y-2">
            <Label>{PATIENT_FORM_LABELS.gender}</Label>
            <Select
              value={values.gender}
              onValueChange={(value) => {
                if (value !== null) {
                  updateField('gender', value as Gender);
                }
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {genders.map((gender) => (
                  <SelectItem key={gender} value={gender}>
                    {genderLabels[gender]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="patient-discount">{PATIENT_FORM_LABELS.discount}</Label>
            <Input
              id="patient-discount"
              type="number"
              min={0}
              max={100}
              step={1}
              value={values.discount}
              onChange={(event) => updateField('discount', Number(event.target.value))}
              required
              aria-invalid={Boolean(errors.discount)}
            />
            {errors.discount && <p className="text-destructive text-sm">{errors.discount}</p>}
          </div>

          {submitError && (
            <p role="alert" className="text-destructive text-sm">
              {submitError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              {PATIENT_FORM_LABELS.cancel}
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Сохранение...'
                : isEditing
                  ? PATIENT_FORM_LABELS.submitEdit
                  : PATIENT_FORM_LABELS.submitCreate}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
