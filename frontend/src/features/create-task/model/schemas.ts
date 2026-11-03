import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(1, 'Название обязательно').max(200, 'Не более 200 символов'),
  description: z.string().trim().max(1000, 'Не более 1000 символов'),
});

export type CreateTaskFormValues = z.infer<typeof createTaskSchema>;
