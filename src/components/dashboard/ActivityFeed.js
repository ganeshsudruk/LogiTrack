/**
 * Activity feed component.
 * Displays a chronological list of recent shipment actions.
 * Can be used as a full-page feed or a compact sidebar widget.
 */

"use client";

import { useState, useEffect } from "react";
import { subscribeToActivityLog } from "@/lib/activityLog";

/**
 * Format a timestamp to a relative or absolute time string.
 * @param {string} isoString - ISO date string
 * @returns {string} Formatted time (e.g., "2m ago", "Jun 15, 12:30 PM")
 */
function formatTime(isoString) {
  if (!isoString) return "";
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

/** Icon for each action type */
const ACTION_ICONS = {
  created: (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-emerald-400"
      >
        <path d="M7 3v8M3 7h8" />
      </svg>
    </div>
  ),
  status_changed: (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500/15">
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-blue-400"
      >
        <path d="M2 7h10M8 3l4 4-4 4" />
      </svg>
    </div>
  ),
};

/**
 * @param {Object} props
 * @param {boolean} props.compact - If true, shows fewer items with compact styling
 * @param {number} props.maxItems - Max number of items to show (default: 50)
 */
export default function ActivityFeed({ compact = false, maxItems = 50 }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToActivityLog(
      (entries) => {
        setActivities(entries);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      maxItems
    );

    return () => unsubscribe();
  }, [maxItems]);

  const displayItems = compact ? activities.slice(0, 8) : activities;

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: compact ? 4 : 8 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3 animate-shimmer rounded-lg p-3">
            <div className="h-8 w-8 rounded-full bg-surface-300" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 w-3/4 rounded bg-surface-300" />
              <div className="h-2 w-1/3 rounded bg-surface-300" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
        Failed to load activity log: {error}
      </div>
    );
  }

  if (displayItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-surface-200">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-text-muted"
          >
            <circle cx="10" cy="10" r="8" />
            <polyline points="10 6 10 10 13 12" />
          </svg>
        </div>
        <p className="text-sm text-text-muted">No activity yet</p>
        <p className="text-xs text-text-muted mt-1">
          Actions will appear here as shipments are updated.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1" role="feed" aria-label="Activity log">
      {displayItems.map((activity, index) => (
        <div
          key={activity.id}
          className="flex items-start gap-3 rounded-xl p-3 hover:bg-surface-200/50 transition-colors animate-fade-in"
          style={{ animationDelay: `${index * 40}ms` }}
          role="article"
        >
          {ACTION_ICONS[activity.action] || ACTION_ICONS.status_changed}

          <div className="flex-1 min-w-0">
            <p className="text-sm text-text-primary leading-snug">
              {activity.message}
            </p>
            <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
              <span>{formatTime(activity.timestamp)}</span>
              {activity.dispatcherEmail && (
                <>
                  <span className="text-border">•</span>
                  <span className="truncate">
                    {activity.dispatcherEmail}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
