import { useQuery } from '@tanstack/react-query';

import type { FindTasksQuery } from '../model/types';

import { taskApi } from './taskApi';

export const TASKS_KEY = ['tasks'] as const;

export const useTasks = (query?: FindTasksQuery) => {
  return useQuery({
    queryKey: [...TASKS_KEY, 'list', query?.status ?? 'all'],
    queryFn: () => taskApi.getAll(query),
  });
};

export const useTask = (id: string) => {
  return useQuery({
    queryKey: [...TASKS_KEY, 'detail', id],
    queryFn: () => taskApi.getOne(id),
    enabled: !!id,
  });
};
