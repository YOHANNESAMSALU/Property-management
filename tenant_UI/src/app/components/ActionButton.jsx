"use client";

import { motion } from "motion/react";

export function ActionButton({ icon: Icon, label, onClick, variant = "primary" }) {
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    outline: "bg-white border-2 border-primary text-primary hover:bg-primary/5",
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all shadow-sm hover:shadow-lg ${variants[variant]}`}
    >
      {Icon && (
        <motion.div
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 5 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
      )}
      <span>{label}</span>
    </motion.button>
  );
}
