"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runGhlIntegrationTests = runGhlIntegrationTests;
const ghlMapper_1 = require("../ghlMapper");
const adapter_1 = require("../adapter");
const client_1 = require("../client");
const errors_1 = require("../errors");
async function runGhlIntegrationTests() {
    const results = [];
    function assert(condition, testName, failureDetail) {
        if (condition) {
            results.push({ name: testName, passed: true });
        }
        else {
            results.push({
                name: testName,
                passed: false,
                error: failureDetail || "Assertion failed",
            });
        }
    }
    // --- Group 1: Data Mapping Tests ---
    try {
        const user = {
            name: "Sophia Martinez",
            email: "sophia@example.com",
            phone: "+1 555-0144",
            role: "GUEST",
            country: "United States",
        };
        const mappedUser = (0, ghlMapper_1.mapUserToGhlContactInput)(user);
        assert(mappedUser.firstName === "Sophia" &&
            mappedUser.lastName === "Martinez" &&
            mappedUser.email === "sophia@example.com" &&
            mappedUser.phone === "+1 555-0144" &&
            mappedUser.country === "United States" &&
            mappedUser.tags?.includes("TicoTicoGuest") === true, "Data Mapping: User model to GHL contact input");
    }
    catch (err) {
        assert(false, "Data Mapping: User model to GHL contact input", String(err));
    }
    try {
        const guest = {
            fullName: "Alejandro Del Mar",
            email: "alejandro@example.com",
            phone: "+506 8888 7777",
            country: "Costa Rica",
        };
        const mappedGuest = (0, ghlMapper_1.mapBookingGuestToGhlContactInput)(guest, "TICO-BOOKING-2026-99");
        assert(mappedGuest.firstName === "Alejandro" &&
            mappedGuest.lastName === "Del Mar" &&
            mappedGuest.email === "alejandro@example.com" &&
            mappedGuest.customFields?.latest_booking_ref === "TICO-BOOKING-2026-99", "Data Mapping: Booking guest to GHL contact input");
    }
    catch (err) {
        assert(false, "Data Mapping: Booking guest to GHL contact input", String(err));
    }
    try {
        const customFields = (0, ghlMapper_1.mapReservationContextToCustomFields)({
            bookingReference: "REF-12345",
            propertyName: "Manuel Antonio Ocean Villa",
            checkIn: "2026-12-01",
            checkOut: "2026-12-07",
            totalAmount: 15400,
        });
        assert(customFields.latest_booking_ref === "REF-12345" &&
            customFields.last_property_booked === "Manuel Antonio Ocean Villa" &&
            customFields.total_amount_usd === 15400, "Data Mapping: Reservation context to custom fields");
    }
    catch (err) {
        assert(false, "Data Mapping: Reservation context to custom fields", String(err));
    }
    try {
        const raw = {
            contact: {
                id: "ghl_c_100",
                firstName: "Mateo",
                lastName: "Silva",
                email: "mateo@example.com",
                tags: ["TicoTicoGuest"],
            },
        };
        const contact = (0, ghlMapper_1.mapGhlRawResponseToContact)(raw);
        const result = (0, ghlMapper_1.mapGhlRawResponseToResult)(raw);
        assert(contact.id === "ghl_c_100" &&
            contact.firstName === "Mateo" &&
            result.contactId === "ghl_c_100", "Data Mapping: Raw GHL API response to normalized contact");
    }
    catch (err) {
        assert(false, "Data Mapping: Raw GHL API response to normalized contact", String(err));
    }
    // --- Group 2: Adapter Contract (Unconfigured Safe Stubs) ---
    const unconfiguredAdapter = new adapter_1.GoHighLevelAdapter();
    try {
        const isConfigured = unconfiguredAdapter.isConfigured();
        const missing = unconfiguredAdapter.getMissingVariables();
        assert(isConfigured === false && missing.length > 0, "Adapter Contract: Environment configuration check");
    }
    catch (err) {
        assert(false, "Adapter Contract: Environment configuration check", String(err));
    }
    try {
        const res = await unconfiguredAdapter.createContact({
            firstName: "Test",
            lastName: "User",
            email: "test@example.com",
        });
        assert(res.success === true &&
            Boolean(res.data?.id) &&
            res.statusCode === 200, "Adapter Contract: Unconfigured createContact safe stub");
    }
    catch (err) {
        assert(false, "Adapter Contract: Unconfigured createContact safe stub", String(err));
    }
    try {
        const res = await unconfiguredAdapter.getContact("test@example.com");
        assert(res.success === true && res.data === null, "Adapter Contract: Unconfigured getContact safe stub");
    }
    catch (err) {
        assert(false, "Adapter Contract: Unconfigured getContact safe stub", String(err));
    }
    try {
        const res = await unconfiguredAdapter.associateReservationContext("ghl_mock_1", {
            bookingReference: "TICO-RES-8877",
            propertyName: "Papagayo Estate",
            checkIn: "2026-11-01",
            checkOut: "2026-11-05",
            totalAmount: 9800,
        });
        assert(res.success === true && res.data?.synced === true, "Adapter Contract: Unconfigured associateReservationContext safe stub");
    }
    catch (err) {
        assert(false, "Adapter Contract: Unconfigured associateReservationContext safe stub", String(err));
    }
    // --- Group 3: Adapter Contract with Mocked Client (Simulating API Responses) ---
    class MockClient extends client_1.GoHighLevelClient {
        isConfigured() {
            return true;
        }
        getMissingConfigVariables() {
            return [];
        }
        async request(endpoint, options) {
            if (endpoint.includes("search")) {
                return [
                    {
                        id: "ghl_mock_found",
                        firstName: "Found",
                        lastName: "User",
                        email: "found@example.com",
                    },
                ];
            }
            if (endpoint.includes("contacts")) {
                return {
                    id: "ghl_mock_created",
                    firstName: "Mock",
                    lastName: "Created",
                    email: "created@example.com",
                };
            }
            throw new errors_1.GoHighLevelError("Unrecognized endpoint in mock");
        }
    }
    const mockedAdapter = new adapter_1.GoHighLevelAdapter(new MockClient());
    try {
        const getRes = await mockedAdapter.getContact("found@example.com");
        assert(getRes.success === true && getRes.data?.id === "ghl_mock_found", "Adapter Contract (Mocked): getContact finds contact");
    }
    catch (err) {
        assert(false, "Adapter Contract (Mocked): getContact finds contact", String(err));
    }
    try {
        const createRes = await mockedAdapter.createContact({
            firstName: "Mock",
            lastName: "Created",
            email: "created@example.com",
        });
        assert(createRes.success === true && createRes.data?.id === "ghl_mock_created", "Adapter Contract (Mocked): createContact creates contact");
    }
    catch (err) {
        assert(false, "Adapter Contract (Mocked): createContact creates contact", String(err));
    }
    // --- Group 4: Error Handling Tests ---
    class FailingClient extends client_1.GoHighLevelClient {
        failureType;
        constructor(failureType) {
            super();
            this.failureType = failureType;
        }
        isConfigured() {
            return true;
        }
        getMissingConfigVariables() {
            return [];
        }
        async request() {
            if (this.failureType === "auth")
                throw new errors_1.GoHighLevelAuthenticationError();
            if (this.failureType === "rateLimit")
                throw new errors_1.GoHighLevelRateLimitError();
            if (this.failureType === "timeout")
                throw new errors_1.GoHighLevelTimeoutError();
            if (this.failureType === "validation")
                throw new errors_1.GoHighLevelValidationError("Invalid payload");
            if (this.failureType === "notFound")
                throw new errors_1.GoHighLevelNotFoundError();
            throw new errors_1.GoHighLevelError("Generic API error", "GENERIC_ERROR", 500);
        }
    }
    try {
        const authAdapter = new adapter_1.GoHighLevelAdapter(new FailingClient("auth"));
        const res = await authAdapter.createContact({
            firstName: "A",
            lastName: "B",
            email: "a@b.com",
        });
        assert(res.success === false && res.statusCode === 401, "Error Handling: 401 Authentication error returns safe response");
    }
    catch (err) {
        assert(false, "Error Handling: 401 Authentication error", String(err));
    }
    try {
        const rateLimitAdapter = new adapter_1.GoHighLevelAdapter(new FailingClient("rateLimit"));
        const res = await rateLimitAdapter.createContact({
            firstName: "A",
            lastName: "B",
            email: "a@b.com",
        });
        assert(res.success === false && res.statusCode === 429, "Error Handling: 429 Rate limit error returns safe response");
    }
    catch (err) {
        assert(false, "Error Handling: 429 Rate limit error", String(err));
    }
    try {
        const timeoutAdapter = new adapter_1.GoHighLevelAdapter(new FailingClient("timeout"));
        const res = await timeoutAdapter.createContact({
            firstName: "A",
            lastName: "B",
            email: "a@b.com",
        });
        assert(res.success === false && res.statusCode === 504, "Error Handling: 504 Timeout error returns safe response");
    }
    catch (err) {
        assert(false, "Error Handling: 504 Timeout error", String(err));
    }
    try {
        const validationAdapter = new adapter_1.GoHighLevelAdapter(new FailingClient("validation"));
        const res = await validationAdapter.createContact({
            firstName: "A",
            lastName: "B",
            email: "a@b.com",
        });
        assert(res.success === false && res.statusCode === 400, "Error Handling: 400 Validation error returns safe response");
    }
    catch (err) {
        assert(false, "Error Handling: 400 Validation error", String(err));
    }
    const allPassed = results.every((r) => r.passed);
    return { allPassed, results };
}
