export interface SubTask {
  id: string;
  title: string;
  description: string;
  scheduledDate: string;
  completed: boolean;
  order: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  finalDueDate: string;
  createdAt: string;
  completed: boolean;
  isBreakdownGenerated: boolean;
  subTasks: SubTask[];
}

export interface AIBreakdownRequest {
  title: string;
  description: string;
  finalDueDate: string;
}

export interface AIBreakdownResponse {
  subTasks: Omit<SubTask, 'id' | 'completed'>[];
}