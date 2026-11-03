import { apiClient } from '@shared/api';

import type { FindTasksQuery, Task } from '../model/types';

export const taskApi = {
  async getAll(query?: FindTasksQuery): Promise<Task[]> {
    const { data } = await apiClient.get<Task[]>('/todos', { params: query });
    return data;
  },

  async getOne(id: string): Promise<Task> {
    const { data } = await apiClient.get<Task>(`/todos/${id}`);
    return data;
  },
};
