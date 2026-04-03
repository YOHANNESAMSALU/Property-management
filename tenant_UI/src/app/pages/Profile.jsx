"use client";

import { useState } from "react";
import { User, Mail, Phone, Edit2, Save } from "lucide-react";

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "(555) 123-4567",
    emergencyContact: "Jane Doe",
    emergencyPhone: "(555) 987-6543",
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your personal information</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        )}
      </div>

      {/* Profile Picture */}
      <div className="bg-card rounded-xl border border-border p-8 shadow-sm text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">{formData.name}</h2>
        <p className="text-muted-foreground">Tenant - Unit 304</p>
      </div>

      {/* Personal Information */}
      <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm space-y-6">
        <h3 className="font-semibold text-foreground pb-3 border-b border-border">
          Personal Information
        </h3>

        <div className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <User className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{formData.name}</span>
              </div>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm text-muted-foreground mb-2">
              Email Address
            </label>
            {isEditing ? (
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{formData.email}</span>
              </div>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm text-muted-foreground mb-2">
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{formData.phone}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm space-y-6">
        <h3 className="font-semibold text-foreground pb-3 border-b border-border">
          Emergency Contact
        </h3>

        <div className="space-y-4">
          {/* Emergency Contact Name */}
          <div>
            <label htmlFor="emergency-contact" className="block text-sm text-muted-foreground mb-2">
              Contact Name
            </label>
            {isEditing ? (
              <input
                type="text"
                id="emergency-contact"
                value={formData.emergencyContact}
                onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <User className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{formData.emergencyContact}</span>
              </div>
            )}
          </div>

          {/* Emergency Phone */}
          <div>
            <label htmlFor="emergency-phone" className="block text-sm text-muted-foreground mb-2">
              Contact Phone
            </label>
            {isEditing ? (
              <input
                type="tel"
                id="emergency-phone"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                className="w-full px-4 py-3 bg-input-background rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            ) : (
              <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{formData.emergencyPhone}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm">
        <h3 className="font-semibold text-foreground mb-4">Account Settings</h3>
        <div className="space-y-3">
          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-muted transition-colors text-foreground">
            Change Password
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-muted transition-colors text-foreground">
            Notification Preferences
          </button>
          <button className="w-full text-left px-4 py-3 rounded-lg hover:bg-muted transition-colors text-destructive">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}
