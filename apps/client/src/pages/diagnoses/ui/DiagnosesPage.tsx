import { useState } from 'react';

import type { Diagnosis } from '@/entities/diagnosis';
import { useDeleteDiagnosis } from '@/features/diagnosis/delete-diagnosis';
import { SaveDiagnosisDialog } from '@/features/diagnosis/save-diagnosis';
import { DiagnosesTableWidget } from '@/widgets/diagnoses-table';

import { Button } from '@/shared/ui/button';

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
          <h2 className="text-foreground text-2xl font-bold tracking-tight">Диагнозы</h2>
          <p className="text-muted-foreground mt-1 text-sm">Управление медицинскими диагнозами поликлиники</p>
        </div>

        <Button type="button" onClick={openCreateDialog}>
          Добавить диагноз
        </Button>
      </div>

      {notification && (
        <div
          role="status"
          className="bg-card text-card-foreground flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm"
        >
          <span>{notification}</span>
          <Button type="button" variant="ghost" size="sm" onClick={() => setNotification(null)}>
            Закрыть
          </Button>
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
