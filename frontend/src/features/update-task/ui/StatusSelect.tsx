import type { Task, ETaskStatus } from '@entities/task';

import { useUpdateTask } from '../api/useUpdateTask';

const statusLabels: Record<ETaskStatus, string> = {
  NEW: 'Новая',
  IN_PROGRESS: 'В работе',
  DONE: 'Выполнена',
};

interface StatusSelectProps {
  task: Task;
}

export const StatusSelect = ({ task }: StatusSelectProps) => {
  const updateTask = useUpdateTask();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateTask.mutate({ id: task.id, status: e.target.value as ETaskStatus });
  };

  return (
    <select
      value={task.status}
      onChange={handleChange}
      disabled={updateTask.isPending}
      className="rounded border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none disabled:opacity-50 cursor-pointer"
    >
      {(Object.keys(statusLabels) as ETaskStatus[]).map((status) => (
        <option key={status} value={status}>
          {statusLabels[status]}
        </option>
      ))}
    </select>
  );
};
