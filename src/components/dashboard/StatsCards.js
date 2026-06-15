/**
 * Stats cards showing shipment counts by status.
 * Displays four color-coded cards with animated count values.
 */

"use client";

/** Status card configuration with icons and colors */
const STATS_CONFIG = [
  {
    key: "Pending",
    label: "Pending",
    color: "text-status-pending",
    bgColor: "bg-status-pending-bg",
    iconBg: "bg-amber-500/20",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-status-pending">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    key: "In Transit",
    label: "In Transit",
    color: "text-status-transit",
    bgColor: "bg-status-transit-bg",
    iconBg: "bg-blue-500/20",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-status-transit">
        <path d="M1 3h15v13H1z" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    key: "Delivered",
    label: "Delivered",
    color: "text-status-delivered",
    bgColor: "bg-status-delivered-bg",
    iconBg: "bg-emerald-500/20",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-status-delivered">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    key: "Delayed",
    label: "Delayed",
    color: "text-status-delayed",
    bgColor: "bg-status-delayed-bg",
    iconBg: "bg-red-500/20",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-status-delayed">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

/**
 * @param {Object} props
 * @param {Array} props.shipments - Array of shipment objects to aggregate
 */
export default function StatsCards({ shipments }) {
  // Count shipments by status
  const counts = STATS_CONFIG.reduce((acc, stat) => {
    acc[stat.key] = shipments.filter((s) => s.status === stat.key).length;
    return acc;
  }, {});

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {STATS_CONFIG.map((stat, index) => (
        <div
          key={stat.key}
          className="glass-light rounded-2xl p-5 hover:border-border-hover transition-all duration-300 animate-fade-in group cursor-default"
          style={{ animationDelay: `${index * 75}ms` }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-text-muted">
                {stat.label}
              </p>
              <p className={`mt-2 text-3xl font-bold ${stat.color}`}>
                {counts[stat.key] || 0}
              </p>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} group-hover:scale-110 transition-transform duration-300`}
            >
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
