"use client";

import React, { createContext, useState, useEffect, ReactNode } from "react";
import { Task, TodoContextType } from "@/types";

export const TodoContext = createContext<TodoContextType | undefined>(
  undefined
);

interface TodoProviderProps {
  children: ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("todoTasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Initialize with some sample tasks if no saved data
      const sampleTasks: Task[] = [
        {
          id: "1",
          title: "Complete project proposal",
          description: "Finish the quarterly project proposal for Q1 2024",
          completed: false,
          priority: "high",
          dueDate: "2024-02-15",
          createdAt: new Date().toISOString(),
        },
        {
          id: "2",
          title: "Review code changes",
          description: "Review pull requests and provide feedback",
          completed: true,
          priority: "medium",
          dueDate: "2024-02-10",
          createdAt: new Date().toISOString(),
        },
      ];
      setTasks(sampleTasks);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem("todoTasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <TodoContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, toggleTask }}
    >
      {children}
    </TodoContext.Provider>
  );
};
