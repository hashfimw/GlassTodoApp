"use client";

import React, { useContext } from "react";
import { motion } from "framer-motion";
import { FilterType } from "@/types";
import { ThemeContext } from "@/contexts/ThemeContext";

interface FilterTabsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: { all: number; completed: number; pending: number };
}

export const FilterTabs: React.FC<FilterTabsProps> = ({
  activeFilter,
  onFilterChange,
  taskCounts,
}) => {
  const { isDark } = useContext(ThemeContext);

  const filters: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All", count: taskCounts.all },
    { key: "pending", label: "Pending", count: taskCounts.pending },
    { key: "completed", label: "Completed", count: taskCounts.completed },
  ];

  return (
    <div
      className={`flex gap-2 p-3 backdrop-blur-xl rounded-2xl shadow-xl ${
        isDark
          ? "bg-gray-900/80 border-gray-700/40 border"
          : "bg-white/80 border-white/30 border"
      }`}
    >
      {filters.map((filter) => (
        <motion.button
          key={filter.key}
          onClick={() => onFilterChange(filter.key)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`flex-1 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 backdrop-blur-sm ${
            activeFilter === filter.key
              ? `bg-blue-500/20 border border-blue-500/30 shadow-lg ${
                  isDark ? "text-blue-400" : "text-blue-600"
                }`
              : `${
                  isDark
                    ? "text-gray-400 hover:bg-gray-800/30"
                    : "text-gray-600 hover:bg-white/20"
                } hover:shadow-md`
          }`}
        >
          {filter.label} ({filter.count})
        </motion.button>
      ))}
    </div>
  );
};
