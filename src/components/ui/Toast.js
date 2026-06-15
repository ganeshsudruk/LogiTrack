/**
 * Toast notification system.
 * Provides success/error feedback with auto-dismiss and slide-in animation.
 */

"use client";

import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

/** Hook to access toast methods. */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

/** Toast types with corresponding styles */
const TOAST_STYLES = {
  success: {
    bg: "bg-emerald-500/15",
    border: "border-emerald-500/30",
    icon: "✓",
    iconBg: "bg-emerald-500",
    text: "text-emerald-300",
  },
  error: {
    bg: "bg-red-500/15",
    border: "border-red-500/30",
    icon: "✕",
    iconBg: "bg-red-500",
    text: "text-red-300",
  },
  info: {
    bg: "bg-blue-500/15",
    border: "border-blue-500/30",
    icon: "ℹ",
    iconBg: "bg-blue-500",
    text: "text-blue-300",
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "success", duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    // Auto-dismiss
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}

      {/* Toast container - fixed bottom-right */}
      <div
        className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map((toast) => {
          const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
          return (
            <div
              key={toast.id}
              className={`animate-slide-in-right pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 shadow-2xl ${style.bg} ${style.border}`}
              role="alert"
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${style.iconBg}`}
              >
                {style.icon}
              </span>
              <span className={`text-sm font-medium ${style.text}`}>
                {toast.message}
              </span>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-2 text-slate-500 hover:text-slate-300 transition-colors"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
