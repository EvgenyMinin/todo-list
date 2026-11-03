import { useMutation } from '@tanstack/react-query';

import type { RegisterDto } from '../model/types';

import { authApi } from './authApi';

export const useRegister = () => {
  return useMutation({
    mutationFn: (dto: RegisterDto) => authApi.register(dto),
  });
};
