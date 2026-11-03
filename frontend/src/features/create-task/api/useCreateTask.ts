import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Task } from '@entities/task';

import { apiClient } from '@shared/api';

import type { CreateTaskDto } from '../model/types';

const createTask = async (dto: CreateTaskDto): Promise<Task> => {
  const { data } = await apiClient.post<Task>('/todos', dto);
  return data;
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};
