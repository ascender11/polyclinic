import { appointmentService } from '@/entities/appointment';

export const fetchAllAppointments = async () => {
  const firstPage = await appointmentService.getAll({
    page: 1,
    limit: 100,
    sortBy: 'visitDate',
    sortOrder: 'asc',
  });

  const appointments = [...firstPage.data];

  for (let page = 2; page <= firstPage.meta.totalPages; page++) {
    const response = await appointmentService.getAll({
      page,
      limit: 100,
      sortBy: 'visitDate',
      sortOrder: 'asc',
    });

    appointments.push(...response.data);
  }

  return appointments;
};
