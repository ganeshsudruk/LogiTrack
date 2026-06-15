/**
 * Reusable skeleton loading components.
 * Provides shimmer-animated placeholders for various content shapes.
 */

/**
 * Generic skeleton block with customizable dimensions.
 * @param {string} className - Additional Tailwind classes for sizing
 */
export function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-shimmer rounded-lg ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}

/** Skeleton for a table row with typical shipment data columns. */
export function SkeletonRow() {
  return (
    <tr className="border-b border-border">
      <td className="px-4 py-4">
        <Skeleton className="h-4 w-20" />
      </td>
      <td className="px-4 py-4">
        <Skeleton className="h-4 w-28" />
      </td>
      <td className="px-4 py-4 hidden md:table-cell">
        <Skeleton className="h-4 w-40" />
      </td>
      <td className="px-4 py-4 hidden lg:table-cell">
        <Skeleton className="h-4 w-14" />
      </td>
      <td className="px-4 py-4">
        <Skeleton className="h-6 w-20 rounded-full" />
      </td>
      <td className="px-4 py-4 hidden sm:table-cell">
        <Skeleton className="h-4 w-24" />
      </td>
      <td className="px-4 py-4">
        <Skeleton className="h-8 w-24 rounded-lg" />
      </td>
    </tr>
  );
}

/** Skeleton for a stats card. */
export function SkeletonCard() {
  return (
    <div className="glass-light rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-8 w-12" />
        </div>
        <Skeleton className="h-12 w-12 rounded-xl" />
      </div>
    </div>
  );
}

/** Multiple skeleton rows for table loading state. */
export function SkeletonTable({ rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </>
  );
}
