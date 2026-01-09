export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export type TaskStatus = 'Pending' | 'Completed';

