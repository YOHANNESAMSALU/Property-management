"use client";

import { useRouter } from "next/navigation";
import { CreditCard, Download, Filter } from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import { ActionButton } from "../components/ActionButton";

export function Payments() {
  const router = useRouter();

  const payments = [
    {
      id: 1,
      amount: "$1,450",
      date: "March 1, 2026",
      status: "Paid",
      method: "Credit Card",
    },
    {
      id: 2,
      amount: "$1,450",
      date: "February 1, 2026",
      status: "Paid",
      method: "Bank Transfer",
    },
    {
      id: 3,
      amount: "$1,450",
      date: "January 1, 2026",
      status: "Paid",
      method: "Credit Card",
    },
    {
      id: 4,
      amount: "$1,450",
      date: "December 1, 2025",
      status: "Paid",
      method: "Credit Card",
    },
    {
      id: 5,
      amount: "$1,450",
      date: "April 1, 2026",
      status: "Unpaid",
      method: "-",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Payments</h1>
          <p className="text-muted-foreground mt-1">View and manage your payment history</p>
        </div>
        <ActionButton
          icon={CreditCard}
          label="Pay Now"
          onClick={() => router.push("/payment")}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
          <Filter className="w-4 h-4" />
          <span className="text-sm">All Payments</span>
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm">
          Paid
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm">
          Unpaid
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm">
          2026
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Date</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Amount</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Method</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Status</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-foreground">{payment.date}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-foreground">{payment.amount}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{payment.method}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={payment.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    {payment.status === "Paid" ? (
                      <button className="text-sm text-primary hover:text-primary/80 flex items-center gap-1 ml-auto">
                        <Download className="w-4 h-4" />
                        Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => router.push("/payment")}
                        className="text-sm text-secondary hover:text-secondary/80 font-medium"
                      >
                        Pay Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="bg-card rounded-xl border border-border p-4 shadow-sm"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-foreground text-lg">{payment.amount}</p>
                <p className="text-sm text-muted-foreground mt-1">{payment.date}</p>
              </div>
              <StatusBadge status={payment.status} />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <span className="text-sm text-muted-foreground">
                {payment.method !== "-" ? payment.method : "Not paid yet"}
              </span>
              {payment.status === "Paid" ? (
                <button className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  Receipt
                </button>
              ) : (
                <button
                  onClick={() => router.push("/payment")}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/90 transition-colors"
                >
                  Pay Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
