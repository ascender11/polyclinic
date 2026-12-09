import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import type { Appointment } from '@/entities/appointment';

interface SortableAppointmentProps {
  appointment: Appointment;
  position: number;
}

export const SortableAppointment = ({ appointment, position }: SortableAppointmentProps) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: appointment.id });

  return (
    <article
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={[
        'flex items-center gap-4 rounded-xl border bg-white p-4',
        isDragging ? 'z-10 border-blue-400 shadow-lg' : 'border-slate-200',
      ].join(' ')}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Переместить приём №${appointment.ticketNumber}`}
        className="flex size-9 shrink-0 cursor-grab items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 active:cursor-grabbing"
      >
        <span aria-hidden="true" className="text-xl leading-none">
          ⠿
        </span>
      </button>

      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-900">
            Талон №{appointment.ticketNumber} · {appointment.patient.fullName}
          </p>
          <p className="mt-1 truncate text-sm text-slate-500">
            {appointment.doctor.fullName} · {appointment.diagnosis.name}
          </p>
        </div>

        <div className="shrink-0 text-sm text-slate-500 sm:text-right">
          {appointment.visitDate.toLocaleDateString('ru-RU')}
        </div>
      </div>

      <span className="hidden w-8 shrink-0 text-right text-sm text-slate-400 tabular-nums sm:block">{position}</span>
    </article>
  );
};
