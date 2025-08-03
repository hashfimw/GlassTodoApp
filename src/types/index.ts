export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string;
  createdAt: string;
}

export type FilterType = "all" | "completed" | "pending";
export type SortType = "dueDate" | "priority" | "created";

export interface TodoContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, "id" | "createdAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
}

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}
