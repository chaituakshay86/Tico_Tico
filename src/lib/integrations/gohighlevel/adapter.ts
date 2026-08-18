import { GoHighLevelClient } from "./client";
import type { IGoHighLevelAdapter } from "./IGoHighLevelAdapter";
export type { IGoHighLevelAdapter } from "./IGoHighLevelAdapter";
import type {
  CRMContact,
  CRMContactCreateInput,
  CRMContactUpdateInput,
  CRMContactSearchInput,
  CRMTag,
  ReservationContextInput,
} from "./types";
import type {
  IntegrationResponse,
  GhlContactPayload,
  GhlContactResult,
} from "../types/integrationTypes";
import {
  GoHighLevelError,
  GoHighLevelAuthenticationError,
  GoHighLevelRateLimitError,
  GoHighLevelTimeoutError,
  GoHighLevelValidationError,
  GoHighLevelNotFoundError,
} from "./errors";
import {
  mapUserToGhlContactInput,
  mapReservationContextToCustomFields,
  mapGhlRawResponseToContact,
  mapGhlRawResponseToResult,
} from "./ghlMapper";

export class GoHighLevelAdapter implements IGoHighLevelAdapter {
  private client: GoHighLevelClient;

  constructor(client: GoHighLevelClient = new GoHighLevelClient()) {
    this.client = client;
  }

  public isConfigured(): boolean {
    return this.client.isConfigured();
  }

  public getMissingVariables(): string[] {
    return this.client.getMissingConfigVariables();
  }

  private handleAdapterError<T>(
    error: unknown,
    defaultMessage: string
  ): IntegrationResponse<T> {
    if (error instanceof GoHighLevelAuthenticationError) {
      return {
        success: false,
        error: "CRM authentication failed server-side.",
        statusCode: 401,
      };
    }
    if (error instanceof GoHighLevelRateLimitError) {
      return {
        success: false,
        error: "CRM API rate limit reached. Synchronization will retry.",
        statusCode: 429,
      };
    }
    if (error instanceof GoHighLevelTimeoutError) {
      return {
        success: false,
        error: "CRM request timed out.",
        statusCode: 504,
      };
    }
    if (error instanceof GoHighLevelValidationError) {
      return {
        success: false,
        error: "Invalid CRM payload structure.",
        statusCode: 400,
      };
    }
    if (error instanceof GoHighLevelNotFoundError) {
      return {
        success: false,
        error: "CRM contact resource not found.",
        statusCode: 404,
      };
    }
    if (error instanceof GoHighLevelError) {
      return {
        success: false,
        error: error.message || defaultMessage,
        statusCode: error.statusCode || 500,
      };
    }

    return {
      success: false,
      error: defaultMessage,
      statusCode: 500,
    };
  }

  public async getContact(
    email: string
  ): Promise<IntegrationResponse<CRMContact | null>> {
    try {
      if (!email || !email.trim()) {
        return {
          success: false,
          error: "Email address is required for CRM contact lookup.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        return {
          success: true,
          data: null,
          statusCode: 200,
        };
      }

      const searchResult = await this.searchContacts({ email: email.trim() });
      if (!searchResult.success || !searchResult.data) {
        return {
          success: false,
          error: searchResult.error || "CRM search lookup failed.",
          statusCode: searchResult.statusCode || 500,
        };
      }

      const match = searchResult.data.length > 0 ? searchResult.data[0] : null;
      return {
        success: true,
        data: match,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact | null>(
        error,
        "Failed to retrieve CRM contact."
      );
    }
  }

  public async getContactById(
    id: string
  ): Promise<IntegrationResponse<CRMContact | null>> {
    try {
      if (!id || !id.trim()) {
        return {
          success: false,
          error: "Contact ID is required.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        return {
          success: true,
          data: null,
          statusCode: 200,
        };
      }

      const raw = await this.client.request<Record<string, unknown>>(
        `/contacts/${encodeURIComponent(id)}`
      );
      const contact = mapGhlRawResponseToContact(raw);

      return {
        success: true,
        data: contact,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact | null>(
        error,
        "Failed to retrieve CRM contact by ID."
      );
    }
  }

  public async createContact(
    input: CRMContactCreateInput
  ): Promise<IntegrationResponse<CRMContact>> {
    try {
      if (!input.email || !input.email.trim()) {
        return {
          success: false,
          error: "Email is required to create a CRM contact.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        const mockContact: CRMContact = {
          id: "ghl_mock_" + Math.random().toString(36).substring(2, 9),
          firstName: input.firstName,
          lastName: input.lastName,
          email: input.email.trim().toLowerCase(),
          phone: input.phone,
          country: input.country,
          tags: input.tags || ["TicoTicoGuest"],
          customFields: input.customFields,
          dateAdded: new Date().toISOString(),
        };

        return {
          success: true,
          data: mockContact,
          statusCode: 200,
        };
      }

      const raw = await this.client.request<Record<string, unknown>>(
        "/contacts/",
        {
          method: "POST",
          body: input,
        }
      );
      const contact = mapGhlRawResponseToContact(raw);

      return {
        success: true,
        data: contact,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact>(
        error,
        "Failed to create CRM contact."
      );
    }
  }

  public async updateContact(
    id: string,
    input: CRMContactUpdateInput
  ): Promise<IntegrationResponse<CRMContact>> {
    try {
      if (!id || !id.trim()) {
        return {
          success: false,
          error: "Contact ID is required to update CRM contact.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        const mockContact: CRMContact = {
          id,
          firstName: input.firstName || "Guest",
          lastName: input.lastName || "",
          email: input.email || "",
          phone: input.phone,
          country: input.country,
          tags: input.tags || ["TicoTicoGuest"],
          customFields: input.customFields,
          dateUpdated: new Date().toISOString(),
        };

        return {
          success: true,
          data: mockContact,
          statusCode: 200,
        };
      }

      const raw = await this.client.request<Record<string, unknown>>(
        `/contacts/${encodeURIComponent(id)}`,
        {
          method: "PUT",
          body: input,
        }
      );
      const contact = mapGhlRawResponseToContact(raw);

      return {
        success: true,
        data: contact,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact>(
        error,
        "Failed to update CRM contact."
      );
    }
  }

  public async searchContacts(
    searchInput: CRMContactSearchInput
  ): Promise<IntegrationResponse<CRMContact[]>> {
    try {
      if (!this.isConfigured()) {
        return {
          success: true,
          data: [],
          statusCode: 200,
        };
      }

      const queryParams = new URLSearchParams();
      if (searchInput.email) queryParams.set("email", searchInput.email);
      if (searchInput.phone) queryParams.set("phone", searchInput.phone);
      if (searchInput.query) queryParams.set("query", searchInput.query);
      if (searchInput.limit)
        queryParams.set("limit", searchInput.limit.toString());

      const rawList = await this.client.request<Record<string, unknown>[]>(
        `/contacts/search?${queryParams.toString()}`
      );
      const contacts = Array.isArray(rawList)
        ? rawList.map((item) => mapGhlRawResponseToContact(item))
        : [];

      return {
        success: true,
        data: contacts,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact[]>(
        error,
        "Failed to search CRM contacts."
      );
    }
  }

  public async associateReservationContext(
    contactId: string,
    reservationDetails: ReservationContextInput
  ): Promise<IntegrationResponse<{ synced: boolean; contactId: string }>> {
    try {
      if (!contactId || !contactId.trim()) {
        return {
          success: false,
          error: "Contact ID is required to associate reservation context.",
          statusCode: 400,
        };
      }

      if (!reservationDetails.bookingReference) {
        return {
          success: false,
          error: "Booking reference is required for reservation context.",
          statusCode: 400,
        };
      }

      const customFields =
        mapReservationContextToCustomFields(reservationDetails);

      const updateRes = await this.updateContact(contactId, {
        customFields,
      });

      if (!updateRes.success) {
        return {
          success: false,
          error:
            updateRes.error ||
            "Failed to associate reservation context on CRM contact.",
          statusCode: updateRes.statusCode || 500,
        };
      }

      return {
        success: true,
        data: {
          synced: true,
          contactId,
        },
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<{ synced: boolean; contactId: string }>(
        error,
        "Failed to associate reservation context with CRM contact."
      );
    }
  }

  public async addContactTag(
    id: string,
    tag: CRMTag
  ): Promise<IntegrationResponse<CRMContact>> {
    try {
      if (!id || !tag) {
        return {
          success: false,
          error: "Contact ID and Tag are required.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        return {
          success: true,
          data: {
            id,
            firstName: "Guest",
            lastName: "",
            email: "",
            tags: [tag],
          },
          statusCode: 200,
        };
      }

      const raw = await this.client.request<Record<string, unknown>>(
        `/contacts/${encodeURIComponent(id)}/tags`,
        {
          method: "POST",
          body: { tags: [tag] },
        }
      );
      const contact = mapGhlRawResponseToContact(raw);

      return {
        success: true,
        data: contact,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact>(
        error,
        "Failed to add tag to CRM contact."
      );
    }
  }

  public async removeContactTag(
    id: string,
    tag: CRMTag
  ): Promise<IntegrationResponse<CRMContact>> {
    try {
      if (!id || !tag) {
        return {
          success: false,
          error: "Contact ID and Tag are required.",
          statusCode: 400,
        };
      }

      if (!this.isConfigured()) {
        return {
          success: true,
          data: {
            id,
            firstName: "Guest",
            lastName: "",
            email: "",
            tags: [],
          },
          statusCode: 200,
        };
      }

      const raw = await this.client.request<Record<string, unknown>>(
        `/contacts/${encodeURIComponent(id)}/tags`,
        {
          method: "DELETE",
          body: { tags: [tag] },
        }
      );
      const contact = mapGhlRawResponseToContact(raw);

      return {
        success: true,
        data: contact,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<CRMContact>(
        error,
        "Failed to remove tag from CRM contact."
      );
    }
  }

  // --- Legacy Compatibility Methods ---

  public async createOrUpdateContact(
    payload: GhlContactPayload
  ): Promise<IntegrationResponse<GhlContactResult>> {
    try {
      if (!payload.email) {
        return {
          success: false,
          error: "Email is required to create or update CRM contact.",
          statusCode: 400,
        };
      }

      const existing = await this.getContact(payload.email);
      let contactId: string;

      if (existing.success && existing.data) {
        contactId = existing.data.id;
        await this.updateContact(contactId, {
          tags: payload.tags,
          customFields: payload.customFields,
        });
      } else {
        const createInput = mapUserToGhlContactInput({
          email: payload.email,
          name: payload.fullName,
          phone: payload.phone,
        });
        if (payload.customFields) {
          createInput.customFields = payload.customFields;
        }
        const created = await this.createContact(createInput);
        contactId = created.data?.id || "ghl_mock_" + Date.now();
      }

      const mockResult = mapGhlRawResponseToResult({
        id: contactId,
        email: payload.email,
        tags: payload.tags || ["TicoTicoGuest"],
      });

      return {
        success: true,
        data: mockResult,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<GhlContactResult>(
        error,
        "Unable to synchronize contact with CRM."
      );
    }
  }

  public async getContactByEmail(
    email: string
  ): Promise<IntegrationResponse<GhlContactResult>> {
    try {
      if (!email) {
        return {
          success: false,
          error: "Email is required for CRM contact lookup.",
          statusCode: 400,
        };
      }

      const res = await this.getContact(email);
      if (!res.success || !res.data) {
        return {
          success: false,
          error: res.error || "CRM contact not found.",
          statusCode: res.statusCode || 404,
        };
      }

      const result: GhlContactResult = {
        contactId: res.data.id,
        email: res.data.email,
        tags: res.data.tags || ["TicoTicoGuest"],
        syncedAt: new Date().toISOString(),
      };

      return {
        success: true,
        data: result,
        statusCode: 200,
      };
    } catch (error: unknown) {
      return this.handleAdapterError<GhlContactResult>(
        error,
        "CRM contact lookup failed."
      );
    }
  }

  public async syncReservationContext(
    contactId: string,
    reservationDetails: ReservationContextInput
  ): Promise<IntegrationResponse<{ synced: boolean; contactId: string }>> {
    return this.associateReservationContext(contactId, reservationDetails);
  }
}

export const goHighLevelAdapter: IGoHighLevelAdapter = new GoHighLevelAdapter();
