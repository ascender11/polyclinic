const REFRESH_TOKEN_KEY = 'refresh_token';

let accessToken: string | null = null;

export const tokenStorage = {
  getAccessToken() {
    return accessToken;
  },

  getRefreshToken() {
    return sessionStorage.getItem(REFRESH_TOKEN_KEY);
  },

  setTokens(access: string, refresh: string) {
    accessToken = access;
    sessionStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  },

  clear() {
    accessToken = null;
    sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};
