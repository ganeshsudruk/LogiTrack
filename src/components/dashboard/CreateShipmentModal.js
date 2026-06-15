/**
 * Create Shipment Modal.
 * Form to add a new shipment with client-side validation.
 * Fields: Sender Name, Receiver Address, Weight (kg), Estimated Delivery Date.
 */

"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { createShipment } from "@/lib/shipments";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/Toast";

/** Initial empty form state */
const INITIAL_FORM = {
  senderName: "",
  receiverAddress: "",
  weightKg: "",
  estimatedDelivery: "",
};

/**
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether the modal is visible
 * @param {Function} props.onClose - Callback to close the modal
 */
export default function CreateShipmentModal({ isOpen, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const { addToast } = useToast();

  /** Update a single form field */
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field being edited
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  /** Validate all form fields and return errors object */
  function validate() {
    const newErrors = {};

    if (!form.senderName.trim()) {
      newErrors.senderName = "Sender name is required";
    }

    if (!form.receiverAddress.trim()) {
      newErrors.receiverAddress = "Receiver address is required";
    }

    if (!form.weightKg || parseFloat(form.weightKg) < 0.1) {
      newErrors.weightKg = "Weight must be at least 0.1 kg";
    }

    if (!form.estimatedDelivery) {
      newErrors.estimatedDelivery = "Estimated delivery date is required";
    } else {
      const deliveryDate = new Date(form.estimatedDelivery);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (deliveryDate < today) {
        newErrors.estimatedDelivery = "Delivery date must be today or later";
      }
    }

    return newErrors;
  }

  /** Handle form submission */
  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await createShipment(form, user?.email || "unknown");
      addToast(`Shipment ${result.trackingId} created successfully!`, "success");
      setForm(INITIAL_FORM);
      setErrors({});
      onClose();
    } catch (error) {
      console.error("Failed to create shipment:", error);
      addToast("Failed to create shipment. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  /** Reset form when modal closes */
  function handleClose() {
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Create New Shipment">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Sender Name */}
        <div>
          <label
            htmlFor="senderName"
            className="mb-1.5 block text-sm font-medium text-text-secondary"
          >
            Sender Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="senderName"
            name="senderName"
            value={form.senderName}
            onChange={handleChange}
            placeholder="Enter sender's full name"
            className={errors.senderName ? "!border-red-400" : ""}
            autoFocus
          />
          {errors.senderName && (
            <p className="mt-1 text-xs text-red-400">{errors.senderName}</p>
          )}
        </div>

        {/* Receiver Address */}
        <div>
          <label
            htmlFor="receiverAddress"
            className="mb-1.5 block text-sm font-medium text-text-secondary"
          >
            Receiver Address <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            id="receiverAddress"
            name="receiverAddress"
            value={form.receiverAddress}
            onChange={handleChange}
            placeholder="Enter full delivery address"
            className={errors.receiverAddress ? "!border-red-400" : ""}
          />
          {errors.receiverAddress && (
            <p className="mt-1 text-xs text-red-400">
              {errors.receiverAddress}
            </p>
          )}
        </div>

        {/* Weight and Delivery Date — side by side */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Weight */}
          <div>
            <label
              htmlFor="weightKg"
              className="mb-1.5 block text-sm font-medium text-text-secondary"
            >
              Weight (kg) <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              id="weightKg"
              name="weightKg"
              value={form.weightKg}
              onChange={handleChange}
              placeholder="0.0"
              min="0.1"
              step="0.1"
              className={errors.weightKg ? "!border-red-400" : ""}
            />
            {errors.weightKg && (
              <p className="mt-1 text-xs text-red-400">{errors.weightKg}</p>
            )}
          </div>

          {/* Estimated Delivery Date */}
          <div>
            <label
              htmlFor="estimatedDelivery"
              className="mb-1.5 block text-sm font-medium text-text-secondary"
            >
              Est. Delivery <span className="text-red-400">*</span>
            </label>
            <input
              type="date"
              id="estimatedDelivery"
              name="estimatedDelivery"
              value={form.estimatedDelivery}
              onChange={handleChange}
              className={errors.estimatedDelivery ? "!border-red-400" : ""}
            />
            {errors.estimatedDelivery && (
              <p className="mt-1 text-xs text-red-400">
                {errors.estimatedDelivery}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl px-4 py-2.5 text-sm font-medium text-text-secondary hover:bg-surface-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-500 active:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            id="submit-shipment-btn"
          >
            {isSubmitting ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
                Create Shipment
              </>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
