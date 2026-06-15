/**
 * Status badge component with color variants per shipment status.
 * Displays a pill-shaped badge with status-appropriate colors.
 */

/** Color mapping for each shipment status */
const STATUS_VARIANTS = {
  Pending: {
    bg: "bg-status-pending-bg",
    text: "text-status-pending",
    dot: "bg-status-pending",
  },
  "In Transit": {
    bg: "bg-status-transit-bg",
    text: "text-status-transit",
    dot: "bg-status-transit",
  },
  Delivered: {
    bg: "bg-status-delivered-bg",
    text: "text-status-delivered",
    dot: "bg-status-delivered",
  },
  Delayed: {
    bg: "bg-status-delayed-bg",
    text: "text-status-delayed",
    dot: "bg-status-delayed",
  },
};

/**
 * @param {Object} props
 * @param {string} props.status - Shipment status string
 * @param {string} props.size - Size variant: "sm" | "md" (default: "md")
 */
export default function Badge({ status, size = "md" }) {
  const variant = STATUS_VARIANTS[status] || STATUS_VARIANTS.Pending;

  const sizeClasses =
    size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium ${variant.bg} ${variant.text} ${sizeClasses}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${variant.dot}`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
