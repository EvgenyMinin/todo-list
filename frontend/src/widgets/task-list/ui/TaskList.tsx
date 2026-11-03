import { useState } from 'react';

import { CreateTaskForm } from '@features/create-task';
import { DeleteTaskButton } from '@features/delete-task';
import { StatusSelect } from '@features/update-task';

import { TaskCard, useTasks, type FilterValue } from '@entities/task';

import { TaskFilter } from './TaskFilter';

export const TaskList = () => {
  const [filter, setFilter] = useState<FilterValue>('ALL');

  const query = filter === 'ALL' ? undefined : { status: filter };
  const { data: tasks, isLoading, isError, error } = useTasks(query);

  return (
    <div className="space-y-6">
      <CreateTaskForm />

      <TaskFilter value={filter} onChange={setFilter} />

      {isLoading && <p className="text-gray-500">Загрузка...</p>}

      {isError && (
        <p className="text-red-600">
          Ошибка загрузки: {(error as Error)?.message ?? 'Неизвестная ошибка'}
        </p>
      )}

      {tasks && tasks.length === 0 && (
        <p className="rounded-lg bg-white p-8 text-center text-gray-500 shadow-sm">
          {filter === 'ALL' ? 'Пока нет задач. Создай первую!' : 'Задач с таким статусом нет'}
        </p>
      )}

      {tasks && tasks.length > 0 && (
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              actions={
                <>
                  <StatusSelect task={task} />
                  <DeleteTaskButton taskId={task.id} />
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};
