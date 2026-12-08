export const routes = {
  home: '/',
  doctors: {
    root: '/doctors',
    id: (id: string) => `/doctors/${id}`,
  },
  patients: '/patients',
  appointments: '/appointments',
  diagnoses: '/diagnoses',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  resetPassword: '/reset-password',
  analytics: '/analytics',
};
