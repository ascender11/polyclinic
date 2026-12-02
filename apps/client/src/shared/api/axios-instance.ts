import axios, { type InternalAxiosRequestConfig } from 'axios';

import { env } from '../config/env';
import { tokenStorage } from '../lib/tokens';

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const axiosInstance = axios.create({
  baseURL: env.VITE_API_BASE_URL,
});

let onAuthFailure: (() => void) | undefined;

export const setAuthFailureHandler = (handler: () => void) => {
  onAuthFailure = handler;
};

let refreshPromise: Promise<string> | null = null;

const isAuthEndpoint = (url = '') =>
  ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'].some((endpoint) => url.includes(endpoint));

const refreshAccessToken = () => {
  if (!refreshPromise) {
    const refreshToken = tokenStorage.getRefreshToken();

    if (!refreshToken) {
      return Promise.reject(new Error('Refresh token is missing'));
    }

    refreshPromise = axiosInstance
      .post('/auth/refresh', { refreshToken })
      .then(({ data }) => {
        tokenStorage.setTokens(data.accessToken, data.refreshToken);

        return data.accessToken as string;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

axiosInstance.interceptors.request.use((config) => {
  const accessToken = tokenStorage.getAccessToken();

  if (accessToken) {
    config.headers.set('Authorization', `Bearer ${accessToken}`);
  }

  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as RetryConfig | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      const accessToken = await refreshAccessToken();

      originalRequest.headers.set('Authorization', `Bearer ${accessToken}`);

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      tokenStorage.clear();
      onAuthFailure?.();

      return Promise.reject(refreshError);
    }
  }
);
