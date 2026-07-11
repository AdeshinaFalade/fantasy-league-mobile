import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useAppStore } from '../../../app/store/useAppStore';
import { authApi } from '../api/authApi';
import { LoginDto, RegisterDto } from '../types';

export const useAuth = () => {
  const { setAuth, clearAuth, user, isAuthenticated } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const login = async (dto: LoginDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authApi.login(dto);
      setAuth(response.token, response.user);
      return response.user;
    } catch (err: any) {
      const msg = err.message || 'Login failed';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const register = async (dto: RegisterDto) => {
    setLoading(true);
    setError(null);
    try {
      const response = await authApi.register(dto);
      setAuth(response.token, response.user);
      return response.user;
    } catch (err: any) {
      const msg = err.message || 'Registration failed';
      setError(msg);
      throw new Error(msg);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await authApi.logout();
    } catch (err) {
      // Clean auth locally even if network logout fails
    } finally {
      queryClient.clear();
      clearAuth();
      setLoading(false);
    }
  };

  return {
    login,
    register,
    logout,
    user,
    isAuthenticated,
    loading,
    error,
  };
};
