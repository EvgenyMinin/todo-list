import { useState } from 'react';

import { TaskList } from '@widgets/task-list';

import { useAuth } from '@features/auth';

import { ConfirmDialog } from '@shared/ui';

export const TodosPage = () => {
  const { user, logout } = useAuth();

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  const handleLogoutConfirm = () => {
    logout();
    setIsLogoutOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Мои задачи</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.name ?? user?.email}</span>
            <button
              type="button"
              onClick={() => setIsLogoutOpen(true)}
              className="text-sm text-red-600 hover:underline cursor-pointer"
            >
              Выйти
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-6 py-8">
        <TaskList />
      </main>

      <ConfirmDialog
        isOpen={isLogoutOpen}
        title="Выйти из аккаунта?"
        message="Вы сможете войти снова в любой момент. Данные задач сохранятся."
        confirmLabel="Выйти"
        cancelLabel="Отмена"
        variant="danger"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setIsLogoutOpen(false)}
      />
    </div>
  );
};
