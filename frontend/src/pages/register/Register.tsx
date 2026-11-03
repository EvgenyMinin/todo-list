import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';

import { zodResolver } from '@hookform/resolvers/zod';

import { registerSchema, useRegister, type RegisterFormValues } from '@features/auth';

import { FormInput } from '@shared/ui';

export const RegisterPage = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const registerMutation = useRegister();
  const navigate = useNavigate();

  const onSubmit = handleSubmit((values) => {
    registerMutation.mutate(values, {
      onSuccess: () => {
        navigate('/login', { replace: true });
      },
    });
  });

  const serverError = (
    registerMutation.error as { response?: { data?: { message?: string | string[] } } }
  )?.response?.data?.message;

  const serverErrorMessage = Array.isArray(serverError) ? serverError.join(', ') : serverError;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={onSubmit}
        noValidate
        className="w-full max-w-md space-y-4 rounded-lg bg-white p-8 shadow"
      >
        <h1 className="text-2xl font-bold text-gray-900">Регистрация</h1>

        <FormInput
          name="email"
          control={control}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
        />

        <FormInput
          name="password"
          control={control}
          label="Пароль"
          type="password"
          autoComplete="new-password"
          hint="Минимум 6 символов"
        />

        {registerMutation.isError && (
          <p className="text-sm text-red-600">{serverErrorMessage ?? 'Ошибка регистрации'}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting || registerMutation.isPending}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {registerMutation.isPending ? 'Регистрация...' : 'Зарегистрироваться'}
        </button>

        <p className="text-center text-sm text-gray-600">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Войти
          </Link>
        </p>
      </form>
    </div>
  );
};
