/**
 * Login page for Firebase Email/Password authentication.
 * Supports toggling between login and sign-up modes.
 * Redirects to dashboard on successful authentication.
 */

"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    displayName: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { user, login, signup, loading: authLoading } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    if (!authLoading && user) {
      router.push("/dashboard");
    }
  }, [user, authLoading, router]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.email.trim() || !form.password.trim()) {
      setError("Email and password are required.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (isSignUp && !form.displayName.trim()) {
      setError("Display name is required for sign up.");
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        await signup(form.email, form.password, form.displayName);
      } else {
        await login(form.email, form.password);
      }
      router.push("/dashboard");
    } catch (err) {
      console.error("Firebase Auth Error:", err.code, err.message);
      // Map Firebase error codes to user-friendly messages
      const errorMessages = {
        "auth/user-not-found": "No account found with this email.",
        "auth/wrong-password": "Incorrect password.",
        "auth/invalid-credential": "Invalid email or password.",
        "auth/email-already-in-use": "An account with this email already exists.",
        "auth/weak-password": "Password should be at least 6 characters.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/too-many-requests":
          "Too many failed attempts. Please try again later.",
        "auth/operation-not-allowed":
          "Email/Password sign-in is not enabled. Please enable it in Firebase Console → Authentication → Sign-in method.",
        "auth/configuration-not-found":
          "Firebase Auth is not configured. Please enable Authentication in your Firebase Console.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection.",
        "auth/internal-error": "An internal error occurred. Please try again.",
      };
      setError(
        errorMessages[err.code] ||
          `Authentication failed (${err.code || "unknown"}). Please try again.`
      );
    } finally {
      setLoading(false);
    }
  }

  // Don't show login page if already authenticated or still checking
  if (authLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-0">
        <div className="h-10 w-10 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-0 px-4">
      {/* Background gradient decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary-600/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-slide-in-up">
        {/* Logo & Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl gradient-primary">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 8L14 3L24 8V20L14 25L4 20V8Z" />
              <path d="M4 8L14 13L24 8" />
              <path d="M14 13V25" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text-primary">
            <span className="gradient-text">LogiTrack</span>
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            {isSignUp
              ? "Create your dispatcher account"
              : "Sign in to your dispatcher dashboard"}
          </p>
        </div>

        {/* Auth Form */}
        <div className="glass-light rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Display Name (sign up only) */}
            {isSignUp && (
              <div className="animate-fade-in">
                <label
                  htmlFor="displayName"
                  className="mb-1.5 block text-sm font-medium text-text-secondary"
                >
                  Display Name
                </label>
                <input
                  type="text"
                  id="displayName"
                  name="displayName"
                  value={form.displayName}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
            )}

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-text-secondary"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="dispatcher@company.com"
                autoComplete="email"
                autoFocus
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-text-secondary"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                autoComplete={isSignUp ? "new-password" : "current-password"}
              />
            </div>

            {/* Error message */}
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400 animate-fade-in">
                {error}
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 py-3 text-sm font-semibold text-white hover:bg-primary-500 active:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              id="auth-submit-btn"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  {isSignUp ? "Creating Account..." : "Signing In..."}
                </>
              ) : isSignUp ? (
                "Create Account"
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Toggle between login/signup */}
          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setError("");
                }}
                className="font-medium text-primary-400 hover:text-primary-300 transition-colors"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-text-muted">
          Real-time logistics management platform
        </p>
      </div>
    </div>
  );
}
