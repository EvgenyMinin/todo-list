import { useMutation } from '@tanstack/react-query';

import type { LoginDto } from '../model/types';

import { authApi } from './authApi';

export const useLogin = () => {
  return useMutation({
    mutationFn: (dto: LoginDto) => authApi.login(dto),
  });
};
