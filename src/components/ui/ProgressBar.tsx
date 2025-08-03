"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProgressBarProps {
  completed: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  completed,
  total,
}) => {
  const percentage = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
        <span className="font-medium">Progress</span>
        <span className="font-medium">
          {completed}/{total} completed
        </span>
      </div>
      <div className="relative">
        <div className="h-3 bg-white/20 dark:bg-gray-700/20 rounded-full overflow-hidden backdrop-blur-sm border border-white/30 dark:border-gray-600/30">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </motion.div>
        </div>
        {percentage > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs font-bold text-white drop-shadow-lg"
          >
            {Math.round(percentage)}%
          </motion.div>
        )}
      </div>
    </div>
  );
};
