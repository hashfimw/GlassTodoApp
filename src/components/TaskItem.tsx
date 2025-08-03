"use client";

import React, { useContext } from "react";
import { motion } from "framer-motion";
import {
  Edit2,
  Trash2,
  CheckCircle2,
  Circle,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { Task } from "@/types";
import { useTodos } from "@/hooks/useTodos";
import { ThemeContext } from "@/contexts/ThemeContext";

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onShowCompleteModal: (task: Task) => void;
  onShowDeleteModal: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onShowCompleteModal,
  onShowDeleteModal,
}) => {
  const { toggleTask } = useTodos();
  const { isDark } = useContext(ThemeContext);

  const priorityColors = {
    low: "text-green-500 bg-green-500/10 border-green-500/20",
    medium: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
    high: "text-red-500 bg-red-500/10 border-red-500/20",
  };

  const isOverdue = new Date(task.dueDate) < new Date() && !task.completed;

  const handleToggleTask = () => {
    if (!task.completed) {
      onShowCompleteModal(task);
    } else {
      toggleTask(task.id);
    }
  };

  const handleDeleteClick = () => {
    onShowDeleteModal(task);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
      className={`group p-5 rounded-2xl backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-300 ${
        isDark
          ? "bg-gray-900/80 border-gray-700/40 border hover:border-gray-600/50"
          : "bg-white/80 border-white/30 border hover:border-white/40"
      } ${task.completed ? "opacity-75" : ""}`}
    >
      <div className="flex items-start gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleTask}
          className={`mt-1 p-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
            task.completed
              ? "text-green-500 hover:text-green-600 bg-green-500/10 hover:bg-green-500/20"
              : `${
                  isDark
                    ? "text-gray-400 hover:text-gray-300 hover:bg-gray-700/10"
                    : "text-gray-400 hover:text-gray-600 hover:bg-white/10"
                }`
          }`}
        >
          {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
        </motion.button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-medium ${
                task.completed
                  ? `line-through ${isDark ? "text-gray-400" : "text-gray-500"}`
                  : `${isDark ? "text-white" : "text-gray-900"}`
              }`}
            >
              {task.title}
            </h3>

            <div className="flex items-center gap-2">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${
                  priorityColors[task.priority]
                }`}
              >
                {task.priority}
              </motion.span>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onEdit(task)}
                className={`p-2 rounded-full transition-all duration-200 backdrop-blur-sm ${
                  isDark
                    ? "hover:bg-gray-700/20 text-gray-500 hover:text-gray-300"
                    : "hover:bg-white/20 text-gray-500 hover:text-gray-700"
                }`}
              >
                <Edit2 size={16} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleDeleteClick}
                className="p-2 rounded-full hover:bg-red-500/20 text-gray-500 hover:text-red-500 transition-all duration-200 backdrop-blur-sm"
              >
                <Trash2 size={16} />
              </motion.button>
            </div>
          </div>

          {task.description && (
            <p
              className={`mt-1 text-sm ${
                task.completed
                  ? `line-through ${isDark ? "text-gray-500" : "text-gray-400"}`
                  : `${isDark ? "text-gray-400" : "text-gray-600"}`
              }`}
            >
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-3 flex items-center gap-2 text-xs px-3 py-1 rounded-full backdrop-blur-sm border ${
                isOverdue
                  ? "text-red-500 bg-red-500/10 border-red-500/20"
                  : task.completed
                  ? `${
                      isDark
                        ? "text-gray-500 bg-gray-500/10 border-gray-500/20"
                        : "text-gray-400 bg-gray-500/10 border-gray-500/20"
                    }`
                  : "text-blue-500 bg-blue-500/10 border-blue-500/20"
              }`}
            >
              {isOverdue ? <AlertCircle size={14} /> : <Calendar size={14} />}
              <span>
                Due: {new Date(task.dueDate).toLocaleDateString()}
                {isOverdue && " (Overdue)"}
              </span>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
