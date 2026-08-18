import { Property, PROPERTIES } from "@/data/mockData";
import { ICloudBedsAdapter } from "./ICloudBedsAdapter";
import { getCloudBedsConfig } from "./cloudbedsConfig";
import {
  mapAvailabilityQueryResult,
  mapPricingQueryResult,
  mapCloudBedsReservationToResult,
} from "./cloudbedsMapper";
import {
  IntegrationResponse,
  PropertyAvailabilityQuery,
  PropertyAvailabilityResult,
  PropertyPricingQuery,
  PropertyPricingResult,
  CloudBedsReservationPayload,
  CloudBedsReservationResult,
} from "../types/integrationTypes";

export class CloudBedsAdapter implements ICloudBedsAdapter {
  private config = getCloudBedsConfig();

  async getProperties(): Promise<IntegrationResponse<Property[]>> {
    try {
      if (!this.config.isConfigured) {
        // Safe development fallback to canonical PROPERTIES data
        return {
          success: true,
          data: PROPERTIES,
          statusCode: 200,
        };
      }

      // Placeholder for future fetch to CloudBeds /getProperties endpoint
      return {
        success: true,
        data: PROPERTIES,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Unable to retrieve properties from Property Management System.",
        statusCode: 503,
      };
    }
  }

  async getAvailability(
    query: PropertyAvailabilityQuery
  ): Promise<IntegrationResponse<PropertyAvailabilityResult>> {
    try {
      const { propertyId } = query;
      const targetProperty = PROPERTIES.find((p) => p.id === propertyId);

      if (!targetProperty) {
        return {
          success: false,
          error: "Property not found in inventory.",
          statusCode: 404,
        };
      }

      const result = mapAvailabilityQueryResult(propertyId, true, []);
      return {
        success: true,
        data: result,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Unable to verify property availability at this time.",
        statusCode: 503,
      };
    }
  }

  async getPricing(
    query: PropertyPricingQuery
  ): Promise<IntegrationResponse<PropertyPricingResult>> {
    try {
      const { propertyId, checkIn, checkOut } = query;
      const targetProperty = PROPERTIES.find((p) => p.id === propertyId);

      const pricePerNight = targetProperty ? targetProperty.pricePerNight : 2500;
      const start = new Date(checkIn).getTime();
      const end = new Date(checkOut).getTime();
      const nights = Math.max(1, Math.ceil((end - start) / (1000 * 3600 * 24)));

      const pricing = mapPricingQueryResult(propertyId, pricePerNight, nights);

      return {
        success: true,
        data: pricing,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Unable to calculate pricing estimate.",
        statusCode: 500,
      };
    }
  }

  async createReservation(
    payload: CloudBedsReservationPayload
  ): Promise<IntegrationResponse<CloudBedsReservationResult>> {
    try {
      if (!payload.propertyId || !payload.checkIn || !payload.checkOut) {
        return {
          success: false,
          error: "Invalid reservation payload details.",
          statusCode: 400,
        };
      }

      const rawReservation = {
        reservationID: "CB-" + Math.floor(100000 + Math.random() * 900000),
        subID: "REF-" + Date.now().toString(36).toUpperCase(),
        status: "confirmed",
        startDate: payload.checkIn,
        endDate: payload.checkOut,
        total: payload.totalAmount,
        dateCreated: new Date().toISOString(),
      };

      const result = mapCloudBedsReservationToResult(rawReservation);

      return {
        success: true,
        data: result,
        statusCode: 201,
      };
    } catch {
      return {
        success: false,
        error: "Failed to create reservation in Property Management System.",
        statusCode: 500,
      };
    }
  }

  async getReservation(
    reservationId: string
  ): Promise<IntegrationResponse<CloudBedsReservationResult>> {
    try {
      if (!reservationId) {
        return {
          success: false,
          error: "Reservation ID is required.",
          statusCode: 400,
        };
      }

      const mockRes = mapCloudBedsReservationToResult({
        reservationID: reservationId,
        subID: `REF-${reservationId}`,
        status: "confirmed",
        startDate: "2026-11-10",
        endDate: "2026-11-15",
        total: 12500,
        dateCreated: new Date().toISOString(),
      });

      return {
        success: true,
        data: mockRes,
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Reservation lookup failed.",
        statusCode: 500,
      };
    }
  }

  async cancelReservation(
    reservationId: string,
    _reason?: string
  ): Promise<IntegrationResponse<{ cancelled: boolean; reservationId: string }>> {
    try {
      if (!reservationId) {
        return {
          success: false,
          error: "Reservation ID is required for cancellation.",
          statusCode: 400,
        };
      }

      return {
        success: true,
        data: {
          cancelled: true,
          reservationId,
        },
        statusCode: 200,
      };
    } catch {
      return {
        success: false,
        error: "Unable to process reservation cancellation.",
        statusCode: 500,
      };
    }
  }
}

export const cloudBedsAdapter: ICloudBedsAdapter = new CloudBedsAdapter();
