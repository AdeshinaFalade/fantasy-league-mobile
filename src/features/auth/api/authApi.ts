import { apiClient } from '../../../services/apiClient';
import { AuthResponse, User, LoginDto, RegisterDto } from '../types';

export const authApi = {
  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', dto);
    return response.data;
  },

  register: async (dto: RegisterDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', dto);
    return response.data;
  },

  me: async (): Promise<{ user: User }> => {
    const response = await apiClient.get<any>('/auth/me');
    const payload = response.data;
    const user = payload?.session?.user || payload?.user || null;
    if (!user) {
      throw new Error('User session not found');
    }
    return { user };
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
};
