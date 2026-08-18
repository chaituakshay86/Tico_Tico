"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapUserToGhlContactInput = mapUserToGhlContactInput;
exports.mapBookingGuestToGhlContactInput = mapBookingGuestToGhlContactInput;
exports.mapReservationContextToCustomFields = mapReservationContextToCustomFields;
exports.mapUserToGhlContact = mapUserToGhlContact;
exports.mapBookingGuestToGhlContact = mapBookingGuestToGhlContact;
exports.mapGhlRawResponseToContact = mapGhlRawResponseToContact;
exports.mapGhlRawResponseToResult = mapGhlRawResponseToResult;
function splitFullName(fullName) {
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
function mapUserToGhlContactInput(user) {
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
function mapBookingGuestToGhlContactInput(guest, bookingRef) {
    const { firstName, lastName } = splitFullName(guest.fullName);
    const customFields = {};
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
function mapReservationContextToCustomFields(reservation) {
    return {
        latest_booking_ref: reservation.bookingReference,
        last_property_booked: reservation.propertyName,
        check_in_date: reservation.checkIn,
        check_out_date: reservation.checkOut,
        total_amount_usd: reservation.totalAmount,
    };
}
// Deprecated/Legacy compatibility functions for IntegrationResponse<GhlContactPayload>
function mapUserToGhlContact(user) {
    return {
        email: user.email.trim().toLowerCase(),
        fullName: user.name ? user.name.trim() : user.email.split("@")[0],
        phone: user.phone ? user.phone.trim() : undefined,
        tags: ["TicoTicoGuest", user.role ? `Role:${user.role}` : "Role:GUEST"],
    };
}
function mapBookingGuestToGhlContact(guest, bookingRef) {
    return {
        email: guest.email.trim().toLowerCase(),
        fullName: guest.fullName.trim(),
        phone: guest.phone.trim(),
        tags: ["TicoTicoGuest", "VIPReservation"],
        customFields: bookingRef ? { latest_booking_ref: bookingRef } : undefined,
    };
}
function mapGhlRawResponseToContact(raw) {
    const contact = raw.contact || raw;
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
        tags: Array.isArray(contact.tags) ? contact.tags : ["TicoTicoGuest"],
        dateAdded: contact.dateAdded ? String(contact.dateAdded) : new Date().toISOString(),
    };
}
function mapGhlRawResponseToResult(raw) {
    const contact = raw.contact || raw;
    return {
        contactId: String(contact.id || contact.contactId || "ghl_mock_" + Date.now()),
        email: String(contact.email || ""),
        tags: Array.isArray(contact.tags) ? contact.tags : ["TicoTicoGuest"],
        syncedAt: new Date().toISOString(),
    };
}
