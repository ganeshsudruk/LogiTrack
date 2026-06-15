/**
 * Full activity log page.
 * Displays a chronological feed of all shipment-related actions.
 */

"use client";

import ActivityFeed from "@/components/dashboard/ActivityFeed";

export default function ActivityPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">Activity Log</h2>
        <p className="mt-1 text-sm text-text-muted">
          A chronological record of all shipment updates and actions.
        </p>
      </div>

      <div className="glass-light rounded-2xl p-4">
        <ActivityFeed maxItems={100} />
      </div>
    </div>
  );
}
