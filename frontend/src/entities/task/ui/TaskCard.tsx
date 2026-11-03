import type { ReactNode } from 'react';

import type { Task } from '../model/types';

import { TaskStatusBadge } from './TaskStatusBadge';

interface TaskCardProps {
  task: Task;
  actions?: ReactNode;
}

export const TaskCard = ({ task, actions }: TaskCardProps) => {
  const created = new Date(task.createdAt).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <article className="rounded-lg bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-medium text-gray-900">{task.title}</h3>
            <TaskStatusBadge status={task.status} />
          </div>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-sm text-gray-600">{task.description}</p>
          )}
          <p className="mt-2 text-xs text-gray-400">{created}</p>
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
    </article>
  );
};
