"use client";

import { useRouter } from "next/navigation";
import { Plus, Wrench } from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import { ActionButton } from "../components/ActionButton";

export function MaintenanceRequests() {
  const router = useRouter();

  const requests = [
    {
      id: 1,
      issue: "Kitchen sink is leaking",
      description: "Water dripping from under the sink, needs urgent attention",
      date: "March 15, 2026",
      status: "In Progress",
    },
    {
      id: 2,
      issue: "Air conditioning not working",
      description: "AC unit not cooling properly, making loud noise",
      date: "March 10, 2026",
      status: "Pending",
    },
    {
      id: 3,
      issue: "Broken bathroom tile",
      description: "Tile near shower is cracked and loose",
      date: "February 28, 2026",
      status: "Completed",
    },
    {
      id: 4,
      issue: "Light fixture in bedroom",
      description: "Light flickering and not working consistently",
      date: "February 20, 2026",
      status: "Completed",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Maintenance Requests</h1>
          <p className="text-muted-foreground mt-1">Track and manage your maintenance issues</p>
        </div>
        <ActionButton
          icon={Plus}
          label="Report New Issue"
        onClick={() => router.push("/report-issue")}
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium whitespace-nowrap">
          All Requests
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm whitespace-nowrap">
          Pending
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm whitespace-nowrap">
          In Progress
        </button>
        <button className="px-4 py-2 rounded-lg bg-white border border-border hover:bg-muted/50 transition-colors text-sm whitespace-nowrap">
          Completed
        </button>
      </div>

      {/* Requests List */}
      <div className="space-y-4">
        {requests.map((request) => (
          <div
            key={request.id}
            className="bg-card rounded-xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1">{request.issue}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{request.description}</p>
                  <p className="text-xs text-muted-foreground">Reported on {request.date}</p>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end gap-3">
                <StatusBadge status={request.status} />
                {request.status !== "Completed" && (
                  <button className="text-sm text-primary hover:text-primary/80 font-medium whitespace-nowrap">
                    View Details
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (hidden when there are requests) */}
      {requests.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">No maintenance requests</h3>
          <p className="text-muted-foreground mb-6">You haven't submitted any maintenance requests yet</p>
          <ActionButton
            icon={Plus}
            label="Report Your First Issue"
            onClick={() => router.push("/report-issue")}
          />
        </div>
      )}
    </div>
  );
}
