import { useState } from 'react';

import type { Diagnosis } from '@/entities/diagnosis';
import { useDeleteDiagnosis } from '@/features/diagnosis/delete-diagnosis';
import { SaveDiagnosisDialog } from '@/features/diagnosis/save-diagnosis';
import { DiagnosesTableWidget } from '@/widgets/diagnoses-table';

export const DiagnosesPage = () => {
  const [editingDiagnosis, setEditingDiagnosis] = useState<Diagnosis | null>(null);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const { deletingId, remove } = useDeleteDiagnosis({
    onSuccess: setNotification,
    onError: setNotification,
  });

  const openCreateDialog = () => {
    setEditingDiagnosis(null);
    setIsSaveDialogOpen(true);
  };

  const openEditDialog = (diagnosis: Diagnosis) => {
    setEditingDiagnosis(diagnosis);
    setIsSaveDialogOpen(true);
  };

  const closeSaveDialog = () => {
    setIsSaveDialogOpen(false);
    setEditingDiagnosis(null);
  };

  const handleSaved = (message: string) => {
    setNotification(message);
    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Диагнозы</h2>
          <p className="mt-1 text-sm text-slate-500">Управление медицинскими диагнозами поликлиники</p>
        </div>

        <button
          type="button"
          onClick={openCreateDialog}
          className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Добавить диагноз
        </button>
      </div>

      {notification && (
        <div
          role="status"
          className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
        >
          <span>{notification}</span>

          <button
            type="button"
            onClick={() => setNotification(null)}
            className="font-medium text-slate-500 hover:text-slate-900"
          >
            Закрыть
          </button>
        </div>
      )}

      <DiagnosesTableWidget
        key={refreshKey}
        deletingId={deletingId}
        onEditDiagnosis={openEditDialog}
        onDeleteDiagnosis={remove}
      />

      {isSaveDialogOpen && (
        <SaveDiagnosisDialog diagnosis={editingDiagnosis} onClose={closeSaveDialog} onSaved={handleSaved} />
      )}
    </div>
  );
};
