import type { Diagnosis } from '@/entities/diagnosis';

import { DIAGNOSIS_FORM_LABELS } from '../model/constants';
import { useSaveDiagnosis } from '../model/use-save-diagnosis';

interface SaveDiagnosisDialogProps {
  diagnosis: Diagnosis | null;
  onClose: () => void;
  onSaved: (message: string) => void;
}

const fieldClassName =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/40 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnosis-dialog-title"
        className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6">
          <h2 id="diagnosis-dialog-title" className="text-xl font-semibold text-slate-900">
            {isEditing ? DIAGNOSIS_FORM_LABELS.editTitle : DIAGNOSIS_FORM_LABELS.createTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500">Заполните информацию о медицинском диагнозе.</p>
        </div>

        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div>
            <label htmlFor="diagnosis-code" className="mb-2 block text-sm font-medium text-slate-700">
              {DIAGNOSIS_FORM_LABELS.code}
            </label>
            <input
              id="diagnosis-code"
              value={values.code}
              onChange={(event) => updateField('code', event.target.value)}
              placeholder={DIAGNOSIS_FORM_LABELS.codePlaceholder}
              className={fieldClassName}
              maxLength={30}
              required
            />
            {errors.code && <p className="mt-1.5 text-sm text-red-600">{errors.code}</p>}
          </div>

          <div>
            <label htmlFor="diagnosis-name" className="mb-2 block text-sm font-medium text-slate-700">
              {DIAGNOSIS_FORM_LABELS.name}
            </label>
            <input
              id="diagnosis-name"
              value={values.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder={DIAGNOSIS_FORM_LABELS.namePlaceholder}
              className={fieldClassName}
              maxLength={160}
              required
            />
            {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
          </div>

          {submitError && (
            <p role="alert" className="text-sm text-red-600">
              {submitError}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              {DIAGNOSIS_FORM_LABELS.cancel}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting
                ? 'Сохранение...'
                : isEditing
                  ? DIAGNOSIS_FORM_LABELS.submitEdit
                  : DIAGNOSIS_FORM_LABELS.submitCreate}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
