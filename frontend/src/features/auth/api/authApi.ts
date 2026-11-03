
import type { User } from '@entities/user';

import { apiClient } from '@shared/api';

import type { AuthResponse, LoginDto, RegisterDto } from '../model/types';

export const authApi = {
  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', dto);
    return data;
  },

  register: async (dto: RegisterDto): Promise<User> => {
    const { data } = await apiClient.post<User>('/auth/register', dto);
    return data;
  },

  deleteAccount: async (password: string): Promise<void> => {
    await apiClient.delete('/auth/me', { data: { password } });
  },
};
