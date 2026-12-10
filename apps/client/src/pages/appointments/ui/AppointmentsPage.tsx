import { useState } from 'react';

import type { Appointment } from '@/entities/appointment';
import { useDeleteAppointment } from '@/features/appointment/delete-appointment';
import { SaveAppointmentDialog } from '@/features/appointment/save-appointment';
import { ExportAppointmentsButton } from '@/features/reports/appointments-report';
import { AppointmentsOrderWidget } from '@/widgets/appointments-order';
import { AppointmentsTableWidget } from '@/widgets/appointments-table';

import { Button } from '@/shared/ui/button';

export const AppointmentsPage = () => {
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const { deletingId, remove } = useDeleteAppointment({
    onSuccess: setNotification,
    onError: setNotification,
  });

  const openCreateDialog = () => {
    setEditingAppointment(null);
    setIsSaveDialogOpen(true);
  };

  const openEditDialog = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setIsSaveDialogOpen(true);
  };

  const closeSaveDialog = () => {
    setIsSaveDialogOpen(false);
    setEditingAppointment(null);
  };

  const handleSaved = (message: string) => {
    setNotification(message);
    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-foreground text-2xl font-bold tracking-tight">Приёмы</h2>
          <p className="text-muted-foreground mt-1 text-sm">Управление талонами и посещениями пациентов</p>
        </div>

        <div className="flex items-center gap-2">
          <ExportAppointmentsButton />
          <Button type="button" onClick={openCreateDialog}>
            Добавить приём
          </Button>
        </div>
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

      <AppointmentsTableWidget
        key={refreshKey}
        deletingId={deletingId}
        onEditAppointment={openEditDialog}
        onDeleteAppointment={remove}
      />

      <AppointmentsOrderWidget />

      {isSaveDialogOpen && (
        <SaveAppointmentDialog appointment={editingAppointment} onClose={closeSaveDialog} onSaved={handleSaved} />
      )}
    </div>
  );
};
