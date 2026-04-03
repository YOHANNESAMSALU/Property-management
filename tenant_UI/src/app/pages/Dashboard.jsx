"use client";

import { useRouter } from "next/navigation";
import { DollarSign, Calendar, AlertCircle, CreditCard, FileText, Wrench } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { StatusBadge } from "../components/StatusBadge";
import { ActionButton } from "../components/ActionButton";
import { motion } from "motion/react";

export function Dashboard() {
  const router = useRouter();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Message */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-semibold text-foreground">Hello, John 👋</h1>
        <p className="text-muted-foreground mt-1">Welcome back to your tenant portal</p>
      </motion.div>

      {/* Summary Cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <motion.div variants={itemVariants}>
          <StatCard
            icon={DollarSign}
            label="Current Rent Amount"
            value="$1,450"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            icon={AlertCircle}
            label="Payment Status"
            value="Paid"
            status={<StatusBadge status="Paid" />}
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatCard
            icon={Calendar}
            label="Next Due Date"
            value="April 1, 2026"
          />
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <div>
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl font-semibold text-foreground mb-4"
        >
          Quick Actions
        </motion.h2>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/payment")}
            className="bg-card rounded-2xl p-6 border border-border hover:border-primary cursor-pointer transition-all hover:shadow-xl group"
          >
            <motion.div 
              className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <CreditCard className="w-6 h-6 text-primary" />
            </motion.div>
            <h3 className="font-semibold text-foreground mb-1">Pay Rent</h3>
            <p className="text-sm text-muted-foreground">Make your monthly payment</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/payments")}
            className="bg-card rounded-2xl p-6 border border-border hover:border-secondary cursor-pointer transition-all hover:shadow-xl group"
          >
            <motion.div 
              className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <FileText className="w-6 h-6 text-secondary" />
            </motion.div>
            <h3 className="font-semibold text-foreground mb-1">View Payments</h3>
            <p className="text-sm text-muted-foreground">Check your payment history</p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/report-issue")}
            className="bg-card rounded-2xl p-6 border border-border hover:border-accent cursor-pointer transition-all hover:shadow-xl group"
          >
            <motion.div 
              className="w-12 h-12 bg-accent/30 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/50 transition-colors"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Wrench className="w-6 h-6 text-accent-foreground" />
            </motion.div>
            <h3 className="font-semibold text-foreground mb-1">Report Issue</h3>
            <p className="text-sm text-muted-foreground">Submit a maintenance request</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div>
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl font-semibold text-foreground mb-4"
        >
          Recent Activity
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="divide-y divide-border">
            <motion.div 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)", x: 4 }}
              transition={{ duration: 0.2 }}
              className="p-4 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                    className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center"
                  >
                    <CreditCard className="w-5 h-5 text-green-600" />
                  </motion.div>
                  <div>
                    <p className="font-medium text-foreground">Payment Received</p>
                    <p className="text-sm text-muted-foreground">March 1, 2026</p>
                  </div>
                </div>
                <motion.p 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 }}
                  className="font-semibold text-foreground"
                >
                  $1,450
                </motion.p>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)", x: 4 }}
              transition={{ duration: 0.2 }}
              className="p-4 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.9, type: "spring" }}
                    className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center"
                  >
                    <Wrench className="w-5 h-5 text-blue-600" />
                  </motion.div>
                  <div>
                    <p className="font-medium text-foreground">Maintenance Request Updated</p>
                    <p className="text-sm text-muted-foreground">March 15, 2026</p>
                  </div>
                </div>
                <StatusBadge status="In Progress" />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)", x: 4 }}
              transition={{ duration: 0.2 }}
              className="p-4 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 1.0, type: "spring" }}
                    className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center"
                  >
                    <Wrench className="w-5 h-5 text-green-600" />
                  </motion.div>
                  <div>
                    <p className="font-medium text-foreground">Maintenance Request Completed</p>
                    <p className="text-sm text-muted-foreground">February 28, 2026</p>
                  </div>
                </div>
                <StatusBadge status="Completed" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
