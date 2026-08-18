"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.goHighLevelAdapter = exports.GoHighLevelAdapter = void 0;
const client_1 = require("./client");
__exportStar(require("./IGoHighLevelAdapter"), exports);
const errors_1 = require("./errors");
const ghlMapper_1 = require("./ghlMapper");
class GoHighLevelAdapter {
    client;
    constructor(client = new client_1.GoHighLevelClient()) {
        this.client = client;
    }
    isConfigured() {
        return this.client.isConfigured();
    }
    getMissingVariables() {
        return this.client.getMissingConfigVariables();
    }
    handleAdapterError(error, defaultMessage) {
        if (error instanceof errors_1.GoHighLevelAuthenticationError) {
            return {
                success: false,
                error: "CRM authentication failed server-side.",
                statusCode: 401,
            };
        }
        if (error instanceof errors_1.GoHighLevelRateLimitError) {
            return {
                success: false,
                error: "CRM API rate limit reached. Synchronization will retry.",
                statusCode: 429,
            };
        }
        if (error instanceof errors_1.GoHighLevelTimeoutError) {
            return {
                success: false,
                error: "CRM request timed out.",
                statusCode: 504,
            };
        }
        if (error instanceof errors_1.GoHighLevelValidationError) {
            return {
                success: false,
                error: "Invalid CRM payload structure.",
                statusCode: 400,
            };
        }
        if (error instanceof errors_1.GoHighLevelNotFoundError) {
            return {
                success: false,
                error: "CRM contact resource not found.",
                statusCode: 404,
            };
        }
        if (error instanceof errors_1.GoHighLevelError) {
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
    async getContact(email) {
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
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to retrieve CRM contact.");
        }
    }
    async getContactById(id) {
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
            const raw = await this.client.request(`/contacts/${encodeURIComponent(id)}`);
            const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
            return {
                success: true,
                data: contact,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to retrieve CRM contact by ID.");
        }
    }
    async createContact(input) {
        try {
            if (!input.email || !input.email.trim()) {
                return {
                    success: false,
                    error: "Email is required to create a CRM contact.",
                    statusCode: 400,
                };
            }
            if (!this.isConfigured()) {
                const mockContact = {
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
            const raw = await this.client.request("/contacts/", {
                method: "POST",
                body: input,
            });
            const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
            return {
                success: true,
                data: contact,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to create CRM contact.");
        }
    }
    async updateContact(id, input) {
        try {
            if (!id || !id.trim()) {
                return {
                    success: false,
                    error: "Contact ID is required to update CRM contact.",
                    statusCode: 400,
                };
            }
            if (!this.isConfigured()) {
                const mockContact = {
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
            const raw = await this.client.request(`/contacts/${encodeURIComponent(id)}`, {
                method: "PUT",
                body: input,
            });
            const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
            return {
                success: true,
                data: contact,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to update CRM contact.");
        }
    }
    async searchContacts(searchInput) {
        try {
            if (!this.isConfigured()) {
                return {
                    success: true,
                    data: [],
                    statusCode: 200,
                };
            }
            const queryParams = new URLSearchParams();
            if (searchInput.email)
                queryParams.set("email", searchInput.email);
            if (searchInput.phone)
                queryParams.set("phone", searchInput.phone);
            if (searchInput.query)
                queryParams.set("query", searchInput.query);
            if (searchInput.limit)
                queryParams.set("limit", searchInput.limit.toString());
            const rawList = await this.client.request(`/contacts/search?${queryParams.toString()}`);
            const contacts = Array.isArray(rawList)
                ? rawList.map((item) => (0, ghlMapper_1.mapGhlRawResponseToContact)(item))
                : [];
            return {
                success: true,
                data: contacts,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to search CRM contacts.");
        }
    }
    async associateReservationContext(contactId, reservationDetails) {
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
            const customFields = (0, ghlMapper_1.mapReservationContextToCustomFields)(reservationDetails);
            const updateRes = await this.updateContact(contactId, {
                customFields,
            });
            if (!updateRes.success) {
                return {
                    success: false,
                    error: updateRes.error ||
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
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to associate reservation context with CRM contact.");
        }
    }
    async addContactTag(id, tag) {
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
            const raw = await this.client.request(`/contacts/${encodeURIComponent(id)}/tags`, {
                method: "POST",
                body: { tags: [tag] },
            });
            const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
            return {
                success: true,
                data: contact,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to add tag to CRM contact.");
        }
    }
    async removeContactTag(id, tag) {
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
            const raw = await this.client.request(`/contacts/${encodeURIComponent(id)}/tags`, {
                method: "DELETE",
                body: { tags: [tag] },
            });
            const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
            return {
                success: true,
                data: contact,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Failed to remove tag from CRM contact.");
        }
    }
    // --- Legacy Compatibility Methods ---
    async createOrUpdateContact(payload) {
        try {
            if (!payload.email) {
                return {
                    success: false,
                    error: "Email is required to create or update CRM contact.",
                    statusCode: 400,
                };
            }
            const existing = await this.getContact(payload.email);
            let contactId;
            if (existing.success && existing.data) {
                contactId = existing.data.id;
                await this.updateContact(contactId, {
                    tags: payload.tags,
                    customFields: payload.customFields,
                });
            }
            else {
                const createInput = (0, ghlMapper_1.mapUserToGhlContactInput)({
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
            const mockResult = (0, ghlMapper_1.mapGhlRawResponseToResult)({
                id: contactId,
                email: payload.email,
                tags: payload.tags || ["TicoTicoGuest"],
            });
            return {
                success: true,
                data: mockResult,
                statusCode: 200,
            };
        }
        catch (error) {
            return this.handleAdapterError(error, "Unable to synchronize contact with CRM.");
        }
    }
    async getContactByEmail(email) {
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
            const result = {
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
        }
        catch (error) {
            return this.handleAdapterError(error, "CRM contact lookup failed.");
        }
    }
    async syncReservationContext(contactId, reservationDetails) {
        return this.associateReservationContext(contactId, reservationDetails);
    }
}
exports.GoHighLevelAdapter = GoHighLevelAdapter;
exports.goHighLevelAdapter = new GoHighLevelAdapter();
