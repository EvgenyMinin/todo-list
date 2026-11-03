export enum ETaskStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: ETaskStatus;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface FindTasksQuery {
  status?: ETaskStatus;
}

export type FilterValue = ETaskStatus | 'ALL';

export type FilterOption = {
  value: FilterValue;
  label: string;
};
