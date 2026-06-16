/**
 * Shipment data table.
 * Displays shipments with sortable columns, status badges,
 * and inline status change controls.
 */

"use client";

import Badge from "@/components/ui/Badge";
import { SkeletonTable } from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import StatusDropdown from "./StatusDropdown";

/**
 * Format an ISO date string to a human-readable short format.
 * @param {string} isoString - ISO date string
 * @returns {string} Formatted date (e.g., "Jun 15, 2026")
 */
function formatDate(isoString) {
  if (!isoString) return "—";
  try {
    return new Date(isoString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

/**
 * @param {Object} props
 * @param {Array} props.shipments - Filtered array of shipment objects to display
 * @param {boolean} props.loading - Whether data is still loading
 * @param {Function} props.onCreateNew - Callback to open the create shipment modal
 */
export default function ShipmentTable({ shipments, loading, onCreateNew }) {
  if (loading) {
    return (
      <div className="glass-light rounded-2xl overflow-hidden">
        <table className="w-full" aria-label="Shipments table loading">
          <thead>
            <tr className="border-b border-border bg-surface-200/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Tracking ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Sender
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">
                Receiver
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">
                Weight
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden sm:table-cell">
                ETA
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <SkeletonTable rows={5} />
          </tbody>
        </table>
      </div>
    );
  }

  if (!shipments || shipments.length === 0) {
    return (
      <div className="glass-light rounded-2xl">
        <EmptyState
          title="No shipments found"
          description="No shipments match your current filters. Try adjusting your search or create a new shipment."
          actionLabel="Create Shipment"
          onAction={onCreateNew}
        />
      </div>
    );
  }

  return (
    <div className="glass-light rounded-2xl overflow-hidden">
      <div className="overflow-x-auto min-h-[260px]">
        <table className="w-full" aria-label="Shipments table" id="shipments-table">
          <thead>
            <tr className="border-b border-border bg-surface-200/50">
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Tracking ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Sender
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">
                Receiver Address
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">
                Weight
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted hidden sm:table-cell">
                ETA
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment, index) => (
              <tr
                key={shipment.id}
                className="relative border-b border-border/50 hover:bg-surface-200/50 transition-colors duration-150 animate-fade-in"
                style={{
                  animationDelay: `${index * 30}ms`,
                  zIndex: shipments.length - index,
                }}
              >
                {/* Tracking ID */}
                <td className="px-4 py-4">
                  <span className="font-mono text-sm font-semibold text-primary-400">
                    {shipment.trackingId}
                  </span>
                </td>

                {/* Sender */}
                <td className="px-4 py-4">
                  <span className="text-sm text-text-primary">
                    {shipment.senderName}
                  </span>
                </td>

                {/* Receiver Address (hidden on small screens) */}
                <td className="px-4 py-4 hidden md:table-cell">
                  <span className="text-sm text-text-secondary max-w-[200px] truncate block">
                    {shipment.receiverAddress}
                  </span>
                </td>

                {/* Weight (hidden on small/medium screens) */}
                <td className="px-4 py-4 hidden lg:table-cell">
                  <span className="text-sm text-text-secondary">
                    {shipment.weightKg} kg
                  </span>
                </td>

                {/* Status badge */}
                <td className="px-4 py-4">
                  <Badge status={shipment.status} />
                </td>

                {/* ETA (hidden on very small screens) */}
                <td className="px-4 py-4 hidden sm:table-cell">
                  <span className="text-sm text-text-secondary">
                    {formatDate(shipment.estimatedDelivery)}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <StatusDropdown shipment={shipment} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table footer with count */}
      <div className="border-t border-border px-4 py-3">
        <p className="text-xs text-text-muted">
          Showing {shipments.length} shipment{shipments.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}
