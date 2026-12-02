import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { initializeAuth } from '@/features/auth';

import { RouterProvider } from './providers';

const bootstrap = async () => {
  await initializeAuth();

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider />
    </StrictMode>
  );
};

bootstrap();
