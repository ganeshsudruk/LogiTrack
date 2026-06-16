/**
 * Firestore operations for shipments collection.
 * Provides real-time subscriptions and CRUD operations.
 * All listeners return unsubscribe functions to prevent memory leaks.
 */

import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  Timestamp,
  getDocs,
  limit,
} from "firebase/firestore";
import { db } from "./firebase";
import { logActivity } from "./activityLog";

const COLLECTION_NAME = "shipments";

/**
 * Subscribe to real-time shipment updates.
 * Shipments are ordered by creation date (newest first).
 *
 * @param {Function} callback - Called with array of shipment objects on each update
 * @param {Function} onError - Called if the listener encounters an error
 * @returns {Function} Unsubscribe function — call this on component unmount
 */
export function subscribeToShipments(callback, onError) {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const shipments = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firestore Timestamps to serializable ISO strings
        createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || null,
        updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || null,
        estimatedDelivery:
          doc.data().estimatedDelivery?.toDate?.()?.toISOString() || null,
      }));
      callback(shipments);
    },
    (error) => {
      console.error("Shipments listener error:", error);
      if (onError) onError(error);
    }
  );
}

/**
 * Generate the next sequential tracking ID.
 * Format: LT-XXXX (e.g., LT-1001, LT-1002)
 *
 * @returns {Promise<string>} Next tracking ID
 */
export async function getNextTrackingId() {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy("createdAt", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    return "LT-1001";
  }

  const lastDoc = snapshot.docs[0].data();
  const lastId = lastDoc.trackingId || "LT-1000";
  const lastNum = parseInt(lastId.split("-")[1], 10);
  return `LT-${lastNum + 1}`;
}

/**
 * Create a new shipment document in Firestore.
 *
 * @param {Object} data - Shipment data
 * @param {string} data.senderName - Name of the sender
 * @param {string} data.receiverAddress - Delivery address
 * @param {number} data.weightKg - Package weight in kilograms
 * @param {string} data.estimatedDelivery - ISO date string for estimated delivery
 * @param {string} dispatcherEmail - Email of the dispatcher creating the shipment
 * @returns {Promise<Object>} Created shipment with tracking ID
 */
export async function createShipment(data, dispatcherEmail) {
  const trackingId = await getNextTrackingId();

  const shipmentData = {
    trackingId,
    senderName: data.senderName.trim(),
    receiverAddress: data.receiverAddress.trim(),
    weightKg: parseFloat(data.weightKg),
    estimatedDelivery: Timestamp.fromDate(new Date(data.estimatedDelivery)),
    status: "Pending",
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
    createdBy: dispatcherEmail,
  };

  const docRef = await addDoc(collection(db, COLLECTION_NAME), shipmentData);

  // Log the creation activity
  await logActivity({
    message: `Shipment #${trackingId} created by ${dispatcherEmail}`,
    dispatcherEmail,
    shipmentId: trackingId,
    action: "created",
  });

  return { id: docRef.id, ...shipmentData, trackingId };
}

/**
 * Update a shipment's status in Firestore.
 *
 * @param {string} docId - Firestore document ID
 * @param {string} trackingId - Human-readable tracking ID (for activity log)
 * @param {string} newStatus - New status value
 * @param {string} dispatcherEmail - Email of the dispatcher making the change
 */
export async function updateShipmentStatus(
  docId,
  trackingId,
  newStatus,
  dispatcherEmail
) {
  const shipmentRef = doc(db, COLLECTION_NAME, docId);

  await updateDoc(shipmentRef, {
    status: newStatus,
    updatedAt: Timestamp.now(),
  });

  // Log the status change activity
  await logActivity({
    message: `Shipment #${trackingId} updated to '${newStatus}' by ${dispatcherEmail}`,
    dispatcherEmail,
    shipmentId: trackingId,
    action: "status_changed",
  });
}

/** Valid shipment statuses */
export const SHIPMENT_STATUSES = [
  "Pending",
  "In Transit",
  "Delivered",
  "Delayed",
];
