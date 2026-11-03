import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { FormInput, FormTextarea } from '@shared/ui';

import { useCreateTask } from '../api/useCreateTask';
import { createTaskSchema, type CreateTaskFormValues } from '../model/schemas';

export const CreateTaskForm = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CreateTaskFormValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
    },
  });

  const createTask = useCreateTask();

  const onSubmit = handleSubmit((values) => {
    createTask.mutate(
      {
        title: values.title,
        description: values.description || undefined,
      },
      {
        onSuccess: () => reset(),
      },
    );
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
      <FormInput name="title" control={control} placeholder="Что нужно сделать?" />

      <FormTextarea
        name="description"
        control={control}
        placeholder="Описание (опционально)"
        rows={2}
      />

      {createTask.isError && (
        <p className="text-sm text-red-600">
          {(createTask.error as { response?: { data?: { message?: string } } })?.response?.data
            ?.message ?? 'Не удалось создать задачу'}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || createTask.isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {createTask.isPending ? 'Создание...' : 'Создать задачу'}
      </button>
    </form>
  );
};
