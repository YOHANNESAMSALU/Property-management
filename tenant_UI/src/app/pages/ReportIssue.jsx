"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle } from "lucide-react";

export function ReportIssue() {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "normal",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      router.push("/maintenance");
    }, 2000);
  };

  if (showSuccess) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">Issue Reported!</h2>
          <p className="text-muted-foreground">Your maintenance request has been submitted successfully</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back</span>
      </button>

      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Report Issue</h1>
        <p className="text-muted-foreground mt-1">Submit a new maintenance request</p>
      </div>

      {/* Report Form */}
      <form onSubmit={handleSubmit} className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm space-y-6">
        {/* Issue Title */}
        <div>
          <label htmlFor="title" className="block text-sm text-muted-foreground mb-2">
            Issue Title *
          </label>
          <input
            type="text"
            id="title"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Kitchen sink is leaking"
            className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm text-muted-foreground mb-3">
            Priority Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            <label
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                formData.priority === "low"
                  ? "border-green-500 bg-green-50"
                  : "border-border bg-white hover:border-green-300"
              }`}
            >
              <input
                type="radio"
                name="priority"
                value="low"
                checked={formData.priority === "low"}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="sr-only"
              />
              <div className="w-3 h-3 rounded-full bg-green-500 mb-2"></div>
              <span className="text-sm font-medium">Low</span>
            </label>

            <label
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                formData.priority === "normal"
                  ? "border-secondary bg-secondary/10"
                  : "border-border bg-white hover:border-secondary/50"
              }`}
            >
              <input
                type="radio"
                name="priority"
                value="normal"
                checked={formData.priority === "normal"}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="sr-only"
              />
              <div className="w-3 h-3 rounded-full bg-secondary mb-2"></div>
              <span className="text-sm font-medium">Normal</span>
            </label>

            <label
              className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                formData.priority === "urgent"
                  ? "border-red-500 bg-red-50"
                  : "border-border bg-white hover:border-red-300"
              }`}
            >
              <input
                type="radio"
                name="priority"
                value="urgent"
                checked={formData.priority === "urgent"}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="sr-only"
              />
              <div className="w-3 h-3 rounded-full bg-red-500 mb-2"></div>
              <span className="text-sm font-medium">Urgent</span>
            </label>
          </div>
        </div>

        {/* Issue Description */}
        <div>
          <label htmlFor="description" className="block text-sm text-muted-foreground mb-2">
            Description *
          </label>
          <textarea
            id="description"
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Please provide detailed information about the issue..."
            rows={6}
            className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
          />
          <p className="text-xs text-muted-foreground mt-2">
            Include any relevant details that will help us address the issue quickly
          </p>
        </div>

        {/* Location (Optional) */}
        <div>
          <label htmlFor="location" className="block text-sm text-muted-foreground mb-2">
            Location in Unit (Optional)
          </label>
          <input
            type="text"
            id="location"
            value={formData.location || ""}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g., Master Bathroom, Kitchen"
            className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 py-3 rounded-xl font-medium border-2 border-border hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-sm hover:shadow-md"
          >
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}
