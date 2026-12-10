import type { DragEndEvent } from '@dnd-kit/core';
import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useEffect, useState } from 'react';

import type { Appointment } from '@/entities/appointment';
import { appointmentService } from '@/entities/appointment';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';

import { SortableAppointment } from './SortableAppointment';

export const AppointmentsOrderWidget = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    let isActive = true;

    const loadAppointments = async () => {
      try {
        const firstPage = await appointmentService.getAll({
          page: 1,
          limit: 100,
          sortBy: 'visitDate',
          sortOrder: 'asc',
        });

        const result = [...firstPage.data];

        for (let page = 2; page <= firstPage.meta.totalPages; page++) {
          const response = await appointmentService.getAll({
            page,
            limit: 100,
            sortBy: 'visitDate',
            sortOrder: 'asc',
          });

          result.push(...response.data);
        }

        if (isActive) {
          setAppointments(result);
        }
      } catch {
        if (isActive) {
          setError('Не удалось загрузить список приёмов.');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadAppointments();

    return () => {
      isActive = false;
    };
  }, []);

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) {
      return;
    }

    setAppointments((current) => {
      const oldIndex = current.findIndex((item) => item.id === active.id);
      const newIndex = current.findIndex((item) => item.id === over.id);

      if (oldIndex === -1 || newIndex === -1) {
        return current;
      }

      return arrayMove(current, oldIndex, newIndex);
    });
  };

  return (
    <Card className="gap-4 p-5">
      <CardHeader className="p-0">
        <CardTitle>Сортировка приёмов</CardTitle>
        <CardDescription>Перетаскивайте записи, чтобы изменить их порядок.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 p-0">
        {isLoading && <p className="text-muted-foreground py-6 text-center text-sm">Загрузка приёмов...</p>}

        {error && (
          <p role="alert" className="text-destructive py-6 text-center text-sm">
            {error}
          </p>
        )}

        {!isLoading && !error && appointments.length === 0 && (
          <p className="text-muted-foreground py-6 text-center text-sm">Приёмов пока нет.</p>
        )}

        {!isLoading && !error && appointments.length > 0 && (
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <SortableContext
              items={appointments.map((appointment) => appointment.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {appointments.map((appointment, index) => (
                  <SortableAppointment key={appointment.id} appointment={appointment} position={index + 1} />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}

        {!isLoading && !error && appointments.length > 0 && (
          <p className="text-muted-foreground text-xs">
            Всего записей: {appointments.length}. Новый порядок действует до перезагрузки страницы.
          </p>
        )}
      </CardContent>
    </Card>
  );
};
