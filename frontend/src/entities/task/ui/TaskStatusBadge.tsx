import type { ETaskStatus } from '../model/types';

const statusConfig: Record<ETaskStatus, { label: string; className: string }> = {
  NEW: { label: 'Новая', className: 'bg-gray-100 text-gray-700' },
  IN_PROGRESS: { label: 'В работе', className: 'bg-blue-100 text-blue-700' },
  DONE: { label: 'Выполнена', className: 'bg-green-100 text-green-700' },
};

interface TaskStatusBadgeProps {
  status: ETaskStatus;
}

export const TaskStatusBadge = ({ status }: TaskStatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
};
