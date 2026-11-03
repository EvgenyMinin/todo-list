import { useState } from 'react';

import { ConfirmDialog } from '@shared/ui';

import { useDeleteTask } from '../api/useDeleteTask';

interface DeleteTaskButtonProps {
  taskId: string;
}

export const DeleteTaskButton = ({ taskId }: DeleteTaskButtonProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const deleteTask = useDeleteTask();

  const handleClick = () => {
    setIsOpen(true);
  };

  const handleConfirm = () => {
    deleteTask.mutate(taskId, {
      onSuccess: () => setIsOpen(false),
    });
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={deleteTask.isPending}
        className="text-sm text-red-600 hover:underline disabled:opacity-50 cursor-pointer"
      >
        Удалить
      </button>

      <ConfirmDialog
        isOpen={isOpen}
        title="Удалить задачу?"
        message="Это действие нельзя отменить. Задача будет удалена навсегда."
        confirmLabel="Удалить"
        cancelLabel="Отмена"
        variant="danger"
        isLoading={deleteTask.isPending}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
};
