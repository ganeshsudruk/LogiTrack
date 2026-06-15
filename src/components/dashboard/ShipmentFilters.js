/**
 * Shipment filter controls.
 * Provides a search bar for tracking IDs and status filter pills.
 */

"use client";

import { SHIPMENT_STATUSES } from "@/lib/shipments";

/** All filter options including "All" */
const FILTER_OPTIONS = ["All", ...SHIPMENT_STATUSES];

/** Color mapping for filter pills */
const FILTER_COLORS = {
  All: "bg-primary-600 text-white",
  Pending: "bg-status-pending text-white",
  "In Transit": "bg-status-transit text-white",
  Delivered: "bg-status-delivered text-white",
  Delayed: "bg-status-delayed text-white",
};

const FILTER_INACTIVE =
  "bg-surface-200 text-text-secondary hover:bg-surface-300";

/**
 * @param {Object} props
 * @param {string} props.searchQuery - Current search input value
 * @param {Function} props.onSearchChange - Called with new search value
 * @param {string} props.activeFilter - Currently active status filter
 * @param {Function} props.onFilterChange - Called with new filter value
 */
export default function ShipmentFilters({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Search bar */}
      <div className="relative w-full sm:max-w-xs">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="7" cy="7" r="5" />
          <path d="M11 11l3 3" />
        </svg>
        <input
          type="text"
          placeholder="Search tracking ID..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-xl !pl-9 !pr-4 !py-2.5 text-sm"
          aria-label="Search shipments by tracking ID"
          id="shipment-search"
        />
      </div>

      {/* Status filter pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
        {FILTER_OPTIONS.map((filter) => (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            role="tab"
            aria-selected={activeFilter === filter}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
              activeFilter === filter
                ? FILTER_COLORS[filter]
                : FILTER_INACTIVE
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
}
