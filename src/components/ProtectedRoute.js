/**
 * Protected route wrapper.
 * Redirects unauthenticated users to /login.
 * Shows loading skeleton while auth state is resolving.
 */

"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  // Show full-page loading state while checking auth
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-0">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
          <p className="text-sm text-text-muted">Authenticating...</p>
        </div>
      </div>
    );
  }

  // Don't render children until we've confirmed authentication
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
