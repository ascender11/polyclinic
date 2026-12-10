import type { Diagnosis } from '@/entities/diagnosis';

import { Button } from '@/shared/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

import { DIAGNOSIS_FORM_LABELS } from '../model/constants';
import { useSaveDiagnosis } from '../model/use-save-diagnosis';

interface SaveDiagnosisDialogProps {
  diagnosis: Diagnosis | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export const SaveDiagnosisDialog = ({ diagnosis, onClose, onSaved }: SaveDiagnosisDialogProps) => {
  const { values, errors, submitError, isSubmitting, updateField, submit } = useSaveDiagnosis({
    diagnosis,
    onSaved,
  });

  const isEditing = diagnosis !== null;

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
      <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto p-6" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{isEditing ? DIAGNOSIS_FORM_LABELS.editTitle : DIAGNOSIS_FORM_LABELS.createTitle}</DialogTitle>
          <DialogDescription>Заполните информацию о медицинском диагнозе.</DialogDescription>
        </DialogHeader>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="diagnosis-code">{DIAGNOSIS_FORM_LABELS.code}</Label>
            <Input
              id="diagnosis-code"
              value={values.code}
              onChange={(event) => updateField('code', event.target.value)}
              placeholder={DIAGNOSIS_FORM_LABELS.codePlaceholder}
              maxLength={30}
              required
              aria-invalid={Boolean(errors.code)}
            />
            {errors.code && <p className="text-destructive text-sm">{errors.code}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="diagnosis-name">{DIAGNOSIS_FORM_LABELS.name}</Label>
            <Input
              id="diagnosis-name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder={DIAGNOSIS_FORM_LABELS.namePlaceholder}
              maxLength={160}
              required
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="text-destructive text-sm">{errors.name}</p>}
          </div>

          {submitError && (
            <p role="alert" className="text-destructive text-sm">
              {submitError}
            </p>
          )}

          <DialogFooter className="border-0 bg-transparent p-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              {DIAGNOSIS_FORM_LABELS.cancel}
            </Button>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? 'Сохранение...'
                : isEditing
                  ? DIAGNOSIS_FORM_LABELS.submitEdit
                  : DIAGNOSIS_FORM_LABELS.submitCreate}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
