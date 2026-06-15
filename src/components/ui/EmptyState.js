/**
 * Empty state component with icon and configurable message.
 * Used when no data matches current filters or no shipments exist.
 */

/**
 * @param {Object} props
 * @param {string} props.title - Primary empty state message
 * @param {string} props.description - Secondary descriptive text
 * @param {string} props.actionLabel - Optional button label
 * @param {Function} props.onAction - Optional button click handler
 */
export default function EmptyState({
  title = "No shipments found",
  description = "Try adjusting your search or filter criteria.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 animate-fade-in">
      {/* Empty state illustration */}
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-200">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          className="text-text-muted"
        >
          <path
            d="M8 12L20 6L32 12V28L20 34L8 28V12Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 12L20 18L32 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 18V34"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="30" cy="10" r="6" fill="#1a2035" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M28 10H32M30 8V12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h3 className="mb-2 text-lg font-semibold text-text-primary">{title}</h3>
      <p className="mb-6 max-w-sm text-center text-sm text-text-muted">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-500 active:bg-primary-700 transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
