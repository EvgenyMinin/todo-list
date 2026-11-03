import { ETaskStatus, type FilterOption } from '../../model/types';

export const TaskFilters: FilterOption[] = [
  { value: 'ALL', label: 'Все' },
  { value: ETaskStatus.NEW, label: 'Новые' },
  { value: ETaskStatus.IN_PROGRESS, label: 'В работе' },
  { value: ETaskStatus.DONE, label: 'Выполненные' },
];
