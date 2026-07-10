import { create } from 'zustand';
import { tokenStorage } from '../../services/storage';

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  role: string;
}

interface AppState {
  // Auth state
  isAuthenticated: boolean;
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  clearAuth: () => void;
  updateUser: (user: Partial<User>) => void;

  // Theme state
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  isAuthenticated: !!tokenStorage.getToken(),
  token: tokenStorage.getToken() || null,
  user: null,

  setAuth: (token, user) => {
    tokenStorage.setToken(token);
    set({ isAuthenticated: true, token, user });
  },

  clearAuth: () => {
    tokenStorage.clearToken();
    tokenStorage.clearRefreshToken();
    set({ isAuthenticated: false, token: null, user: null });
  },

  updateUser: (updatedUser) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updatedUser } : null,
    }));
  },

  theme: tokenStorage.getTheme() || 'light',
  setTheme: (theme) => {
    tokenStorage.setTheme(theme);
    set({ theme });
  },
  toggleTheme: () => {
    set((state) => {
      const nextTheme = state.theme === 'light' ? 'dark' : 'light';
      tokenStorage.setTheme(nextTheme);
      return { theme: nextTheme };
    });
  },
}));
