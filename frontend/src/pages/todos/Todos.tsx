import { TaskCard, useTasks } from '@entities/task';

export const TodosPage = () => {
  const { data: tasks, isLoading, isError, error } = useTasks();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Мои задачи</h1>
          <div className="flex items-center gap-4">
            {/* <span className="text-sm text-gray-600">{user?.name ?? user?.email}</span>
            <button onClick={logout} className="text-sm text-red-600 hover:underline">
              Выйти
            </button> */}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-6 py-8">
        {isLoading && <p className="text-gray-500">Загрузка...</p>}

        {isError && (
          <p className="text-red-600">
            Ошибка: {(error as { message?: string })?.message ?? 'неизвестная'}
          </p>
        )}

        {tasks && tasks.length === 0 && (
          <p className="text-center text-gray-500">Пока нет задач. Создай первую!</p>
        )}

        {tasks?.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </main>
    </div>
  );
};
