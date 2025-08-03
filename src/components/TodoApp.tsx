"use client";

import React, { useState, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Sun, Moon, Clock, CheckCircle2, Trash2 } from "lucide-react";
import { FilterType, SortType, Task } from "@/types";
import { useTodos } from "@/hooks/useTodos";
import { ThemeContext } from "@/contexts/ThemeContext";
import { TaskItem } from "./TaskItem";
import { TaskModal } from "./ui/TaskModal";
import { FilterTabs } from "./ui/FilterTabs";
import { ProgressBar } from "./ui/ProgressBar";
import { ConfirmationModal } from "./ui/ConfirmationModal";

export const TodoApp: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTodos();
  const { isDark, toggleTheme } = useContext(ThemeContext);

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [sortBy, setSortBy] = useState<SortType>("created");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTaskForModal, setSelectedTaskForModal] = useState<
    Task | undefined
  >();

  // Filter and sort tasks
  const filteredTasks = tasks.filter((task) => {
    switch (activeFilter) {
      case "completed":
        return task.completed;
      case "pending":
        return !task.completed;
      default:
        return true;
    }
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "dueDate":
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case "priority":
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      default:
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }
  });

  // Task counts for filter tabs
  const taskCounts = {
    all: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  const handleAddTask = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmitTask = (taskData: Omit<Task, "id" | "createdAt">) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  const handleShowCompleteModal = (task: Task) => {
    setSelectedTaskForModal(task);
    setShowCompleteModal(true);
  };

  const handleShowDeleteModal = (task: Task) => {
    setSelectedTaskForModal(task);
    setShowDeleteModal(true);
  };

  const handleConfirmComplete = () => {
    if (selectedTaskForModal) {
      updateTask(selectedTaskForModal.id, {
        completed: !selectedTaskForModal.completed,
      });
      setSelectedTaskForModal(undefined);
    }
  };

  const handleConfirmDelete = () => {
    if (selectedTaskForModal) {
      deleteTask(selectedTaskForModal.id);
      setSelectedTaskForModal(undefined);
    }
  };

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 ${
        isDark
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
          : "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse ${
            isDark ? "bg-gray-600" : "bg-blue-400"
          }`}
        ></div>
        <div
          className={`absolute top-3/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl animate-pulse delay-1000 ${
            isDark ? "bg-gray-500" : "bg-purple-400"
          }`}
        ></div>
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-5 blur-3xl animate-pulse delay-500 ${
            isDark ? "bg-gray-400" : "bg-indigo-400"
          }`}
        ></div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`flex items-center justify-between mb-8 p-6 rounded-2xl backdrop-blur-xl shadow-2xl ${
            isDark
              ? "bg-gray-900/80 border-gray-700/40 border"
              : "bg-white/80 border-white/30 border"
          }`}
        >
          <div>
            <h1
              className={`text-3xl font-bold mb-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              My Tasks
            </h1>
            <p className={`${isDark ? "text-gray-400" : "text-gray-600"}`}>
              Stay organized and productive
            </p>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className={`p-3 rounded-xl backdrop-blur-xl transition-all duration-300 shadow-lg hover:shadow-xl ${
                isDark
                  ? "bg-gray-800/50 border-gray-700/40 border text-gray-300 hover:bg-gray-800/70 hover:border-gray-600/50"
                  : "bg-white/20 border-white/30 border text-gray-700 hover:bg-white/30 hover:border-white/40"
              }`}
            >
              <motion.div
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.5 }}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </motion.div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddTask}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 font-medium hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 border border-blue-500/30 backdrop-blur-xl shadow-lg hover:shadow-xl ${
                isDark ? "text-blue-400" : "text-blue-600"
              }`}
            >
              <motion.div
                animate={{ rotate: [0, 90, 0] }}
                transition={{ duration: 0.3 }}
              >
                <Plus size={20} />
              </motion.div>
              Add Task
            </motion.button>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`mb-6 p-6 rounded-2xl backdrop-blur-xl shadow-2xl ${
            isDark
              ? "bg-gray-900/80 border-gray-700/40 border"
              : "bg-white/80 border-white/30 border"
          }`}
        >
          <ProgressBar
            completed={taskCounts.completed}
            total={taskCounts.all}
          />
        </motion.div>

        {/* Filters and Sort */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          <div className="flex-1">
            <FilterTabs
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              taskCounts={taskCounts}
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortType)}
            className={`px-6 py-3 rounded-xl backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-lg hover:shadow-xl transition-all duration-300 ${
              isDark
                ? "bg-gray-900/80 border-gray-700/40 border text-white"
                : "bg-white/80 border-white/30 border text-gray-900"
            }`}
          >
            <option value="created">Sort by Created</option>
            <option value="dueDate">Sort by Due Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </motion.div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence>
            {sortedTasks.length > 0 ? (
              sortedTasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onShowCompleteModal={handleShowCompleteModal}
                  onShowDeleteModal={handleShowDeleteModal}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`text-center py-16 px-8 rounded-2xl backdrop-blur-xl ${
                  isDark
                    ? "bg-gray-900/60 border-gray-700/30 border"
                    : "bg-white/60 border-white/20 border"
                }`}
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <Clock
                    size={64}
                    className={`mx-auto mb-4 opacity-30 ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  />
                </motion.div>
                <p
                  className={`text-xl font-medium mb-2 ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  No tasks found
                </p>
                <p
                  className={`text-sm ${
                    isDark ? "text-gray-500" : "text-gray-500"
                  }`}
                >
                  {activeFilter === "all"
                    ? "Add your first task to get started!"
                    : `No ${activeFilter} tasks at the moment`}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Task Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          task={editingTask}
          onSubmit={handleSubmitTask}
        />

        {/* Complete Task Confirmation Modal */}
        <ConfirmationModal
          isOpen={showCompleteModal}
          onClose={() => {
            setShowCompleteModal(false);
            setSelectedTaskForModal(undefined);
          }}
          onConfirm={handleConfirmComplete}
          title="Complete Task"
          message={`Are you sure you want to mark "${selectedTaskForModal?.title}" as completed?`}
          confirmText="Mark Complete"
          confirmColor="green"
          icon={<CheckCircle2 size={20} />}
        />

        {/* Delete Task Confirmation Modal */}
        <ConfirmationModal
          isOpen={showDeleteModal}
          onClose={() => {
            setShowDeleteModal(false);
            setSelectedTaskForModal(undefined);
          }}
          onConfirm={handleConfirmDelete}
          title="Delete Task"
          message={`Are you sure you want to delete "${selectedTaskForModal?.title}"? This action cannot be undone.`}
          confirmText="Delete Task"
          confirmColor="red"
          icon={<Trash2 size={20} />}
        />
      </div>
    </div>
  );
};
