import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

import { fetchAllAppointments } from '../api/fetch-all-appointments';
import { buildAppointmentsReport } from './build-appointments-report';

pdfMake.addVirtualFileSystem(pdfFonts);

export const exportAppointmentsReport = async () => {
  const appointments = await fetchAllAppointments();
  const document = buildAppointmentsReport(appointments);

  await pdfMake.createPdf(document).download('отчёт-по-приёмам.pdf');
};
