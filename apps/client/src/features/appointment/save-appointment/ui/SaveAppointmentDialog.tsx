import type { Appointment } from '@/entities/appointment';

import { Button } from '@/shared/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';
import { Spinner } from '@/shared/ui/spinner';
import { Textarea } from '@/shared/ui/textarea';

import { APPOINTMENT_FORM_LABELS } from '../model/constants';
import { useSaveAppointment } from '../model/use-save-appointment';

interface SaveAppointmentDialogProps {
  appointment: Appointment | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

export const SaveAppointmentDialog = ({ appointment, onClose, onSaved }: SaveAppointmentDialogProps) => {
  const { values, errors, submitError, isSubmitting, isLoadingReferences, references, updateField, submit } =
    useSaveAppointment({ appointment, onSaved });

  const isEditing = appointment !== null;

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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>
            {isEditing ? APPOINTMENT_FORM_LABELS.editTitle : APPOINTMENT_FORM_LABELS.createTitle}
          </DialogTitle>
          <DialogDescription>Заполните информацию о посещении пациента.</DialogDescription>
        </DialogHeader>

        {isLoadingReferences ? (
          <div className="text-muted-foreground flex items-center justify-center gap-2 py-12 text-sm">
            <Spinner />
            Загрузка справочников...
          </div>
        ) : (
          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              void handleSubmit();
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="appointment-ticket">{APPOINTMENT_FORM_LABELS.ticketNumber}</Label>
                <Input
                  id="appointment-ticket"
                  type="number"
                  min={1}
                  step={1}
                  value={values.ticketNumber}
                  onChange={(event) => updateField('ticketNumber', event.target.value)}
                  required
                  aria-invalid={Boolean(errors.ticketNumber)}
                />
                {errors.ticketNumber && <p className="text-destructive text-sm">{errors.ticketNumber}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment-date">{APPOINTMENT_FORM_LABELS.visitDate}</Label>
                <Input
                  id="appointment-date"
                  type="datetime-local"
                  value={values.visitDate}
                  onChange={(event) => updateField('visitDate', event.target.value)}
                  required
                  aria-invalid={Boolean(errors.visitDate)}
                />
                {errors.visitDate && <p className="text-destructive text-sm">{errors.visitDate}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment-doctor">{APPOINTMENT_FORM_LABELS.doctor}</Label>
                <Select
                  value={values.doctorId}
                  onValueChange={(value) => {
                    if (value !== null) {
                      updateField('doctorId', value);
                    }
                  }}
                >
                  <SelectTrigger id="appointment-doctor" className="w-full" aria-invalid={Boolean(errors.doctorId)}>
                    <SelectValue placeholder="Выберите врача" />
                  </SelectTrigger>
                  <SelectContent>
                    {references.doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={String(doctor.id)}>
                        {doctor.fullName} — {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.doctorId && <p className="text-destructive text-sm">{errors.doctorId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment-patient">{APPOINTMENT_FORM_LABELS.patient}</Label>
                <Select
                  value={values.patientId}
                  onValueChange={(value) => {
                    if (value !== null) {
                      updateField('patientId', value);
                    }
                  }}
                >
                  <SelectTrigger id="appointment-patient" className="w-full" aria-invalid={Boolean(errors.patientId)}>
                    <SelectValue placeholder="Выберите пациента" />
                  </SelectTrigger>
                  <SelectContent>
                    {references.patients.map((patient) => (
                      <SelectItem key={patient.id} value={String(patient.id)}>
                        {patient.fullName} — карта №{patient.medicalCardNumber}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.patientId && <p className="text-destructive text-sm">{errors.patientId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment-diagnosis">{APPOINTMENT_FORM_LABELS.diagnosis}</Label>
                <Select
                  value={values.diagnosisId}
                  onValueChange={(value) => {
                    if (value !== null) {
                      updateField('diagnosisId', value);
                    }
                  }}
                >
                  <SelectTrigger
                    id="appointment-diagnosis"
                    className="w-full"
                    aria-invalid={Boolean(errors.diagnosisId)}
                  >
                    <SelectValue placeholder="Выберите диагноз" />
                  </SelectTrigger>
                  <SelectContent>
                    {references.diagnoses.map((diagnosis) => (
                      <SelectItem key={diagnosis.id} value={String(diagnosis.id)}>
                        {diagnosis.code} — {diagnosis.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.diagnosisId && <p className="text-destructive text-sm">{errors.diagnosisId}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="appointment-cost">{APPOINTMENT_FORM_LABELS.cost}</Label>
                <Input
                  id="appointment-cost"
                  type="number"
                  min={0}
                  step="0.01"
                  value={values.cost}
                  onChange={(event) => updateField('cost', event.target.value)}
                  required
                  aria-invalid={Boolean(errors.cost)}
                />
                {errors.cost && <p className="text-destructive text-sm">{errors.cost}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="appointment-purpose">{APPOINTMENT_FORM_LABELS.purpose}</Label>
              <Textarea
                id="appointment-purpose"
                value={values.purpose}
                onChange={(event) => updateField('purpose', event.target.value)}
                rows={3}
                maxLength={500}
                required
                aria-invalid={Boolean(errors.purpose)}
              />
              {errors.purpose && <p className="text-destructive text-sm">{errors.purpose}</p>}
            </div>

            {submitError && (
              <p role="alert" className="text-destructive text-sm">
                {submitError}
              </p>
            )}

            <DialogFooter className="border-0 bg-transparent p-0">
              <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
                {APPOINTMENT_FORM_LABELS.cancel}
              </Button>
              <Button
                type="submit"
                disabled={
                  isSubmitting ||
                  references.doctors.length === 0 ||
                  references.patients.length === 0 ||
                  references.diagnoses.length === 0
                }
              >
                {isSubmitting
                  ? 'Сохранение...'
                  : isEditing
                    ? APPOINTMENT_FORM_LABELS.submitEdit
                    : APPOINTMENT_FORM_LABELS.submitCreate}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
