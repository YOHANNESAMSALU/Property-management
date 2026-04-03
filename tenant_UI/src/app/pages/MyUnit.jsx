import { Building2, MapPin, DollarSign, Calendar } from "lucide-react";

export function MyUnit() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground">My Unit</h1>
        <p className="text-muted-foreground mt-1">View your unit details and lease information</p>
      </div>

      {/* Unit Details Card */}
      <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-md">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Unit 304</h2>
              <p className="text-muted-foreground">Sunset Apartments</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Property Name */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Property Name</p>
                <p className="font-semibold text-foreground">Sunset Apartments</p>
                <p className="text-sm text-muted-foreground mt-1">
                  123 Oak Street, Springfield, CA 94102
                </p>
              </div>
            </div>

            {/* Unit Number */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Unit Number</p>
                <p className="font-semibold text-foreground">304</p>
                <p className="text-sm text-muted-foreground mt-1">
                  2 Bedroom, 1 Bathroom
                </p>
              </div>
            </div>

            {/* Monthly Rent */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Monthly Rent</p>
                <p className="font-semibold text-foreground text-2xl">$1,450</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Due on the 1st of each month
                </p>
              </div>
            </div>

            {/* Lease Start Date */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Lease Start Date</p>
                <p className="font-semibold text-foreground">January 1, 2025</p>
                <p className="text-sm text-muted-foreground mt-1">
                  12-month lease agreement
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h3 className="font-semibold text-foreground mb-4">Lease Details</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Lease End Date</span>
            <span className="font-medium text-foreground">December 31, 2025</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Security Deposit</span>
            <span className="font-medium text-foreground">$1,450</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-muted-foreground">Pet Policy</span>
            <span className="font-medium text-foreground">No pets allowed</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-muted-foreground">Parking</span>
            <span className="font-medium text-foreground">1 assigned space (#34)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
