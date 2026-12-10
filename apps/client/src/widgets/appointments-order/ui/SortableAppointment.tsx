import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';

import type { Appointment } from '@/entities/appointment';

import { Button } from '@/shared/ui/button';
import { Card } from '@/shared/ui/card';

interface SortableAppointmentProps {
  appointment: Appointment;
  position: number;
}

export const SortableAppointment = ({ appointment, position }: SortableAppointmentProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: appointment.id,
  });

  return (
    <Card
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={[
        'flex-row items-center gap-4 border p-4 shadow-none ring-0',
        isDragging ? 'z-10 border-primary shadow-lg' : 'border-border',
      ].join(' ')}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        {...attributes}
        {...listeners}
        aria-label={`Переместить приём №${appointment.ticketNumber}`}
        className="text-muted-foreground hover:bg-accent hover:text-accent-foreground cursor-grab active:cursor-grabbing"
      >
        <GripVertical />
      </Button>

      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-foreground truncate text-sm font-semibold">
            Талон №{appointment.ticketNumber} · {appointment.patient.fullName}
          </p>
          <p className="text-muted-foreground mt-1 truncate text-sm">
            {appointment.doctor.fullName} · {appointment.diagnosis.name}
          </p>
        </div>

        <div className="text-muted-foreground shrink-0 text-sm sm:text-right">
          {appointment.visitDate.toLocaleDateString('ru-RU')}
        </div>
      </div>

      <span className="text-muted-foreground hidden w-8 shrink-0 text-right text-sm tabular-nums sm:block">
        {position}
      </span>
    </Card>
  );
};
