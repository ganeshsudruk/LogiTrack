/**
 * Authentication context provider for Firebase Auth.
 * Provides user state, login, signup, and logout functionality
 * to all child components via React Context.
 */

"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const AuthContext = createContext({});

/**
 * Hook to access authentication state and methods.
 * Must be used within an AuthProvider.
 *
 * @returns {{ user: Object|null, loading: boolean, login: Function, signup: Function, logout: Function }}
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

/**
 * AuthProvider wraps the app to provide authentication state.
 * Sets up a Firebase onAuthStateChanged listener with proper cleanup.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to auth state changes on mount, cleanup on unmount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  /**
   * Sign in with email and password.
   * @param {string} email
   * @param {string} password
   */
  async function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  /**
   * Create a new account with email, password, and display name.
   * @param {string} email
   * @param {string} password
   * @param {string} displayName
   */
  async function signup(email, password, displayName) {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    // Set the display name for the dispatcher identity
    if (displayName) {
      await updateProfile(result.user, { displayName });
    }
    return result;
  }

  /** Sign out the current user. */
  async function logout() {
    return signOut(auth);
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
