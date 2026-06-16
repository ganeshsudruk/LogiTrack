/**
 * Main dashboard page.
 * Composes StatsCards, ShipmentFilters, ShipmentTable,
 * CreateShipmentModal, and a compact ActivityFeed sidebar widget.
 * Uses real-time Firestore subscription for shipment data.
 */

"use client";

import { useState, useEffect, useMemo } from "react";
import { subscribeToShipments } from "@/lib/shipments";
import Link from "next/link";
import StatsCards from "@/components/dashboard/StatsCards";
import ShipmentFilters from "@/components/dashboard/ShipmentFilters";
import ShipmentTable from "@/components/dashboard/ShipmentTable";
import CreateShipmentModal from "@/components/dashboard/CreateShipmentModal";
import ActivityFeed from "@/components/dashboard/ActivityFeed";

export default function DashboardPage() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Subscribe to real-time shipment updates
  useEffect(() => {
    const unsubscribe = subscribeToShipments(
      (data) => {
        setShipments(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    // Clean up listener on unmount to prevent memory leaks
    return () => unsubscribe();
  }, []);

  // Client-side filtering: by status and search query
  const filteredShipments = useMemo(() => {
    let result = shipments;

    // Filter by status
    if (activeFilter !== "All") {
      result = result.filter((s) => s.status === activeFilter);
    }

    // Filter by tracking ID search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((s) =>
        s.trackingId?.toLowerCase().includes(query)
      );
    }

    return result;
  }, [shipments, activeFilter, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Error banner */}
      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400 animate-fade-in">
          <strong>Connection Error:</strong> {error}. Data may not be up to
          date. Please check your Firebase configuration.
        </div>
      )}

      {/* Stats overview cards */}
      <StatsCards shipments={shipments} />

      {/* Main content: table + sidebar activity feed */}
      <div className="flex flex-col gap-6 xl:flex-row">
        {/* Left: Shipment table section */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Filter bar + Create button */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <ShipmentFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex shrink-0 items-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-500 active:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
              id="create-shipment-btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8 3v10M3 8h10" />
              </svg>
              New Shipment
            </button>
          </div>

          {/* Shipments table */}
          <ShipmentTable
            shipments={filteredShipments}
            loading={loading}
            onCreateNew={() => setIsCreateModalOpen(true)}
          />
        </div>

        {/* Right: Activity feed sidebar (hidden on small screens) */}
        <div className="w-full xl:w-80 shrink-0">
          <div className="glass-light rounded-2xl sticky top-24">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="text-sm font-semibold text-text-primary">
                Recent Activity
              </h2>
              <Link
                href="/dashboard/activity"
                className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
              >
                View All →
              </Link>
            </div>
            <div className="p-3 max-h-[500px] overflow-y-auto">
              <ActivityFeed compact />
            </div>
          </div>
        </div>
      </div>

      {/* Create shipment modal */}
      <CreateShipmentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}
