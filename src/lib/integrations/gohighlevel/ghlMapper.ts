import type {
  CRMContact,
  CRMContactCreateInput,
  ReservationContextInput,
  CRMCustomValue,
} from "./types";
import type { GhlContactPayload, GhlContactResult } from "../types/integrationTypes";

export interface UserGuestInput {
  name?: string | null;
  email: string;
  phone?: string | null;
  role?: string;
  country?: string | null;
}

export interface BookingGuestInput {
  fullName: string;
  email: string;
  phone: string;
  country?: string | null;
}

function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const trimmed = fullName.trim();
  if (!trimmed) {
    return { firstName: "Guest", lastName: "Guest" };
  }
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }
  const firstName = parts[0];
  const lastName = parts.slice(1).join(" ");
  return { firstName, lastName };
}

export function mapUserToGhlContactInput(user: UserGuestInput): CRMContactCreateInput {
  const name = user.name ? user.name.trim() : user.email.split("@")[0];
  const { firstName, lastName } = splitFullName(name);

  return {
    firstName,
    lastName,
    email: user.email.trim().toLowerCase(),
    phone: user.phone ? user.phone.trim() : undefined,
    country: user.country ? user.country.trim() : undefined,
    tags: ["TicoTicoGuest", user.role ? `Role:${user.role}` : "Role:GUEST"],
  };
}

export function mapBookingGuestToGhlContactInput(
  guest: BookingGuestInput,
  bookingRef?: string
): CRMContactCreateInput {
  const { firstName, lastName } = splitFullName(guest.fullName);

  const customFields: Record<string, CRMCustomValue> = {};
  if (bookingRef) {
    customFields.latest_booking_ref = bookingRef;
  }
  if (guest.country) {
    customFields.country = guest.country;
  }

  return {
    firstName,
    lastName,
    email: guest.email.trim().toLowerCase(),
    phone: guest.phone.trim(),
    country: guest.country ? guest.country.trim() : undefined,
    tags: ["TicoTicoGuest", "VIPReservation"],
    customFields: Object.keys(customFields).length > 0 ? customFields : undefined,
  };
}

export function mapReservationContextToCustomFields(
  reservation: ReservationContextInput
): Record<string, CRMCustomValue> {
  return {
    latest_booking_ref: reservation.bookingReference,
    last_property_booked: reservation.propertyName,
    check_in_date: reservation.checkIn,
    check_out_date: reservation.checkOut,
    total_amount_usd: reservation.totalAmount,
  };
}

// Deprecated/Legacy compatibility functions for IntegrationResponse<GhlContactPayload>
export function mapUserToGhlContact(user: UserGuestInput): GhlContactPayload {
  return {
    email: user.email.trim().toLowerCase(),
    fullName: user.name ? user.name.trim() : user.email.split("@")[0],
    phone: user.phone ? user.phone.trim() : undefined,
    tags: ["TicoTicoGuest", user.role ? `Role:${user.role}` : "Role:GUEST"],
  };
}

export function mapBookingGuestToGhlContact(
  guest: BookingGuestInput,
  bookingRef?: string
): GhlContactPayload {
  return {
    email: guest.email.trim().toLowerCase(),
    fullName: guest.fullName.trim(),
    phone: guest.phone.trim(),
    tags: ["TicoTicoGuest", "VIPReservation"],
    customFields: bookingRef ? { latest_booking_ref: bookingRef } : undefined,
  };
}

export function mapGhlRawResponseToContact(
  raw: Record<string, unknown>
): CRMContact {
  const contact = (raw.contact as Record<string, unknown>) || raw;
  const firstName = String(contact.firstName || contact.first_name || "Guest");
  const lastName = String(contact.lastName || contact.last_name || "");
  const email = String(contact.email || "").trim().toLowerCase();
  const id = String(contact.id || contact.contactId || "ghl_mock_" + Date.now());

  return {
    id,
    firstName,
    lastName,
    email,
    phone: contact.phone ? String(contact.phone) : undefined,
    country: contact.country ? String(contact.country) : undefined,
    tags: Array.isArray(contact.tags) ? (contact.tags as string[]) : ["TicoTicoGuest"],
    dateAdded: contact.dateAdded ? String(contact.dateAdded) : new Date().toISOString(),
  };
}

export function mapGhlRawResponseToResult(
  raw: Record<string, unknown>
): GhlContactResult {
  const contact = (raw.contact as Record<string, unknown>) || raw;
  return {
    contactId: String(contact.id || contact.contactId || "ghl_mock_" + Date.now()),
    email: String(contact.email || ""),
    tags: Array.isArray(contact.tags) ? (contact.tags as string[]) : ["TicoTicoGuest"],
    syncedAt: new Date().toISOString(),
  };
}
