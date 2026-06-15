/**
 * Firestore operations for the activity log collection.
 * Tracks all shipment-related actions for audit and display.
 */

import {
  collection,
  onSnapshot,
  addDoc,
  query,
  orderBy,
  limit as firestoreLimit,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION_NAME = "activityLog";

/**
 * Subscribe to real-time activity log updates.
 * Returns most recent entries first, limited to prevent excessive reads.
 *
 * @param {Function} callback - Called with array of activity entries on each update
 * @param {Function} onError - Called if the listener encounters an error
 * @param {number} maxEntries - Maximum number of entries to fetch (default: 50)
 * @returns {Function} Unsubscribe function — call on component unmount
 */
export function subscribeToActivityLog(callback, onError, maxEntries = 50) {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("timestamp", "desc"),
    firestoreLimit(maxEntries)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const entries = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate?.()?.toISOString() || null,
      }));
      callback(entries);
    },
    (error) => {
      console.error("Activity log listener error:", error);
      if (onError) onError(error);
    }
  );
}

/**
 * Write a new activity log entry to Firestore.
 *
 * @param {Object} entry - Activity log entry
 * @param {string} entry.message - Human-readable description of the action
 * @param {string} entry.dispatcherEmail - Email of the acting dispatcher
 * @param {string} entry.shipmentId - Related tracking ID
 * @param {string} entry.action - Action type: "created" | "status_changed"
 */
export async function logActivity(entry) {
  await addDoc(collection(db, COLLECTION_NAME), {
    message: entry.message,
    dispatcherEmail: entry.dispatcherEmail,
    shipmentId: entry.shipmentId,
    action: entry.action,
    timestamp: Timestamp.now(),
  });
}
