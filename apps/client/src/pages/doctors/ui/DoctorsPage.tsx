import { useState } from 'react';

import type { Doctor } from '@/entities/doctor';
import { useDeleteDoctor } from '@/features/doctor/delete-doctor';
import { SaveDoctorDialog } from '@/features/doctor/save-doctor';
import { DoctorsTableWidget } from '@/widgets/doctors-table';

import { Button } from '@/shared/ui/button';

export const DoctorsPage = () => {
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const { deletingId, remove } = useDeleteDoctor({
    onSuccess: setNotification,
    onError: setNotification,
  });

  const openCreateDialog = () => {
    setEditingDoctor(null);
    setIsSaveDialogOpen(true);
  };

  const openEditDialog = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setIsSaveDialogOpen(true);
  };

  const closeSaveDialog = () => {
    setIsSaveDialogOpen(false);
    setEditingDoctor(null);
  };

  const handleSaved = (message: string) => {
    setNotification(message);
    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-foreground text-2xl font-bold tracking-tight">Врачи</h2>
          <p className="text-muted-foreground mt-1 text-sm">Управление врачами поликлиники</p>
        </div>

        <Button type="button" onClick={openCreateDialog}>
          Добавить врача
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

      <DoctorsTableWidget
        key={refreshKey}
        deletingId={deletingId}
        onEditDoctor={openEditDialog}
        onDeleteDoctor={remove}
      />

      {isSaveDialogOpen && <SaveDoctorDialog doctor={editingDoctor} onClose={closeSaveDialog} onSaved={handleSaved} />}
    </div>
  );
};
