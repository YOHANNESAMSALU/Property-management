"use client";

import { motion } from "motion/react";

export function StatusBadge({ status }) {
  const styles = {
    paid: "bg-green-100 text-green-700 border-green-200",
    unpaid: "bg-orange-100 text-orange-700 border-orange-200",
    late: "bg-red-100 text-red-700 border-red-200",
    pending: "bg-orange-100 text-orange-700 border-orange-200",
    "in progress": "bg-blue-100 text-blue-700 border-blue-200",
    completed: "bg-green-100 text-green-700 border-green-200",
  };

  const style = styles[status.toLowerCase()] || "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <motion.span 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${style}`}
    >
      {status}
    </motion.span>
  );
}
