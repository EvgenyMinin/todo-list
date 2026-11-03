import { z } from 'zod';

export const loginSchema = z.object({
  email: z.email({ error: 'Некорректный email' }),
  password: z.string().min(1, 'Пароль обязателен'),
});

export const registerSchema = z.object({
  email: z.email({ error: 'Некорректный email' }),
  password: z.string().min(1, 'Пароль обязателен'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
