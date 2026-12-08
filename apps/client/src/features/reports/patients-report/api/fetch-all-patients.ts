import { patientService } from '@/entities/patient';

export const fetchAllPatients = async () => {
  const firstPage = await patientService.getAll({
    page: 1,
    limit: 100,
    sortBy: 'id',
    sortOrder: 'asc',
  });

  const patients = [...firstPage.data];

  for (let page = 2; page <= firstPage.meta.totalPages; page++) {
    const response = await patientService.getAll({
      page,
      limit: 100,
      sortBy: 'id',
      sortOrder: 'asc',
    });

    patients.push(...response.data);
  }

  return patients;
};
