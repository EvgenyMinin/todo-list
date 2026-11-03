import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { Task, ETaskStatus } from '@entities/task';

import { apiClient } from '@shared/api';

interface UpdateTaskArgs {
  id: string;
  status?: ETaskStatus;
  title?: string;
  description?: string;
}

const updateTask = async ({ id, ...dto }: UpdateTaskArgs): Promise<Task> => {
  const { data } = await apiClient.patch<Task>(`/todos/${id}`, dto);
  return data;
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};
