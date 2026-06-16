/**
 * Status dropdown for changing a shipment's status.
 * Fires a Firestore update on selection with optimistic UI.
 */

"use client";

import { useState, useRef, useEffect } from "react";
import { SHIPMENT_STATUSES, updateShipmentStatus } from "@/lib/shipments";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/Toast";
import Badge from "@/components/ui/Badge";

/**
 * @param {Object} props
 * @param {Object} props.shipment - The shipment object
 * @param {string} props.shipment.id - Firestore document ID
 * @param {string} props.shipment.trackingId - Tracking ID (e.g., "LT-1001")
 * @param {string} props.shipment.status - Current status
 */
export default function StatusDropdown({ shipment }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const dropdownRef = useRef(null);
  const { user } = useAuth();
  const { addToast } = useToast();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen]);

  async function handleStatusChange(newStatus) {
    if (newStatus === shipment.status) {
      setIsOpen(false);
      return;
    }

    setIsUpdating(true);
    setIsOpen(false);

    try {
      await updateShipmentStatus(
        shipment.id,
        shipment.trackingId,
        newStatus,
        user?.email || "unknown"
      );
      addToast(
        `${shipment.trackingId} updated to "${newStatus}"`,
        "success"
      );
    } catch (error) {
      console.error("Failed to update status:", error);
      addToast("Failed to update status. Please try again.", "error");
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className={`relative ${isOpen ? "z-30" : ""}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isUpdating}
        className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs hover:border-border-hover hover:bg-surface-200 transition-all disabled:opacity-50"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={`Change status of ${shipment.trackingId}`}
        id={`status-dropdown-${shipment.trackingId}`}
      >
        {isUpdating ? (
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full border border-primary-400 border-t-transparent animate-spin" />
            <span className="text-text-muted">Updating...</span>
          </span>
        ) : (
          <>
            <Badge status={shipment.status} size="sm" />
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={`text-text-muted transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              <path d="M3 4.5L6 7.5L9 4.5" />
            </svg>
          </>
        )}
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div
          className="absolute right-0 top-full z-30 mt-1 w-40 rounded-xl border border-border bg-surface-100 shadow-2xl animate-scale-in overflow-hidden"
          role="listbox"
          aria-label="Select status"
        >
          {SHIPMENT_STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              role="option"
              aria-selected={shipment.status === status}
              className={`flex w-full items-center gap-2 px-3 py-2.5 text-xs transition-colors ${
                shipment.status === status
                  ? "bg-primary-600/10 text-primary-400"
                  : "text-text-secondary hover:bg-surface-200 hover:text-text-primary"
              }`}
            >
              <Badge status={status} size="sm" />
              {shipment.status === status && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="ml-auto text-primary-400"
                >
                  <polyline points="2 6 5 9 10 3" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
