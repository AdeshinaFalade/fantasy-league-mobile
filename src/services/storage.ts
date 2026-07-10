import { createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'fantasy-league-storage',
});

export const tokenStorage = {
  getToken: () => storage.getString('auth_token'),
  setToken: (token: string) => storage.set('auth_token', token),
  clearToken: () => storage.remove('auth_token'),

  getRefreshToken: () => storage.getString('refresh_token'),
  setRefreshToken: (token: string) => storage.set('refresh_token', token),
  clearRefreshToken: () => storage.remove('refresh_token'),

  getTheme: () => storage.getString('theme') as 'light' | 'dark' | undefined,
  setTheme: (theme: 'light' | 'dark') => storage.set('theme', theme),
};
