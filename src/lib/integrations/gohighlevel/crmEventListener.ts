import type {
  EventEnvelope,
  UserCreatedPayload,
  BookingCreatedPayload,
  BookingUpdatedPayload,
  BookingCancelledPayload,
} from "../../events/types";
import { GoHighLevelAdapter } from "./adapter";
import {
  mapUserToGhlContactInput,
  mapBookingGuestToGhlContactInput,
} from "./ghlMapper";
import type { IntegrationResponse } from "../types/integrationTypes";
import type { CRMContact } from "./types";

/**
 * GoHighLevel Event Listener & CRM Sync Strategy
 *
 * NOTE: Automatic CRM synchronization is currently INACTIVE by default.
 * These handler functions prepare the integration architecture to respond to domain events
 * (UserRegistered, BookingCreated, BookingConfirmed, BookingCancelled)
 * once event subscription is enabled.
 */

export class GoHighLevelEventListener {
  private adapter: GoHighLevelAdapter;

  constructor(adapter: GoHighLevelAdapter = new GoHighLevelAdapter()) {
    this.adapter = adapter;
  }

  /**
   * Handle UserRegistered (user.created) event.
   */
  public async handleUserRegistered(
    event: EventEnvelope<UserCreatedPayload>
  ): Promise<IntegrationResponse<CRMContact>> {
    const { payload } = event;
    const contactInput = mapUserToGhlContactInput({
      email: payload.email,
      role: payload.role,
    });
    return this.adapter.createContact(contactInput);
  }

  /**
   * Handle BookingCreated (booking.created) event.
   */
  public async handleBookingCreated(
    event: EventEnvelope<BookingCreatedPayload>,
    guestInfo?: { fullName: string; email: string; phone: string; country?: string }
  ): Promise<IntegrationResponse<CRMContact>> {
    const { payload } = event;
    const email = guestInfo?.email || "guest@example.com";
    const fullName = guestInfo?.fullName || "Guest";
    const phone = guestInfo?.phone || "";

    const contactInput = mapBookingGuestToGhlContactInput(
      { fullName, email, phone, country: guestInfo?.country },
      payload.bookingReference
    );

    const contactRes = await this.adapter.createContact(contactInput);

    if (contactRes.success && contactRes.data) {
      await this.adapter.associateReservationContext(contactRes.data.id, {
        bookingReference: payload.bookingReference,
        propertyName: payload.propertyId,
        checkIn: payload.checkIn,
        checkOut: payload.checkOut,
        totalAmount: payload.totalAmount,
      });
    }

    return contactRes;
  }

  /**
   * Handle BookingConfirmed (booking.updated with status CONFIRMED) event.
   */
  public async handleBookingConfirmed(
    event: EventEnvelope<BookingUpdatedPayload>
  ): Promise<IntegrationResponse<CRMContact>> {
    const { payload } = event;
    if (payload.status !== "CONFIRMED") {
      return {
        success: true,
        statusCode: 200,
      };
    }

    const searchRes = await this.adapter.searchContacts({
      query: payload.bookingReference,
    });

    if (searchRes.success && searchRes.data && searchRes.data.length > 0) {
      const contact = searchRes.data[0];
      return this.adapter.addContactTag(contact.id, "Status:ConfirmedBooking");
    }

    return {
      success: true,
      statusCode: 200,
    };
  }

  /**
   * Handle BookingCancelled (booking.cancelled) event.
   */
  public async handleBookingCancelled(
    event: EventEnvelope<BookingCancelledPayload>
  ): Promise<IntegrationResponse<CRMContact>> {
    const { payload } = event;
    const searchRes = await this.adapter.searchContacts({
      query: payload.bookingReference,
    });

    if (searchRes.success && searchRes.data && searchRes.data.length > 0) {
      const contact = searchRes.data[0];
      return this.adapter.addContactTag(contact.id, "Status:CancelledBooking");
    }

    return {
      success: true,
      statusCode: 200,
    };
  }
}
