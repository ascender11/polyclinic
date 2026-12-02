import { createBrowserRouter, RouterProvider as ReactRouterProvider } from 'react-router';

import { AppLayout } from '@/app/layout';
import { AppointmentsPage } from '@/pages/appointments';
import { DiagnosesPage } from '@/pages/diagnoses';
import { DoctorDetailsPage } from '@/pages/doctor-details';
import { DoctorsPage } from '@/pages/doctors';
import { Home } from '@/pages/home';
import { LoginPage } from '@/pages/login';
import { PatientsPage } from '@/pages/patients';
import { RegisterPage } from '@/pages/register';

import { routes } from '@/shared/config';

import { ProtectedRoute } from './ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: routes.login,
    element: <LoginPage />,
  },
  {
    path: routes.register,
    element: <RegisterPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: routes.home,
            element: <Home />,
          },
          {
            path: routes.doctors.root,
            element: <DoctorsPage />,
          },

          {
            path: routes.doctors.id(':id'),
            element: <DoctorDetailsPage />,
          },
          {
            path: routes.patients,
            element: <PatientsPage />,
          },
          {
            path: routes.diagnoses,
            element: <DiagnosesPage />,
          },
          {
            path: routes.appointments,
            element: <AppointmentsPage />,
          },
        ],
      },
    ],
  },
]);

export const RouterProvider = () => <ReactRouterProvider router={router} />;
