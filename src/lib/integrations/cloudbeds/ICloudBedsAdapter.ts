import { Property } from "@/data/mockData";
import {
  IntegrationResponse,
  PropertyAvailabilityQuery,
  PropertyAvailabilityResult,
  PropertyPricingQuery,
  PropertyPricingResult,
  CloudBedsReservationPayload,
  CloudBedsReservationResult,
} from "../types/integrationTypes";

export interface ICloudBedsAdapter {
  getProperties(): Promise<IntegrationResponse<Property[]>>;
  getAvailability(
    query: PropertyAvailabilityQuery
  ): Promise<IntegrationResponse<PropertyAvailabilityResult>>;
  getPricing(
    query: PropertyPricingQuery
  ): Promise<IntegrationResponse<PropertyPricingResult>>;
  createReservation(
    payload: CloudBedsReservationPayload
  ): Promise<IntegrationResponse<CloudBedsReservationResult>>;
  getReservation(
    reservationId: string
  ): Promise<IntegrationResponse<CloudBedsReservationResult>>;
  cancelReservation(
    reservationId: string,
    reason?: string
  ): Promise<IntegrationResponse<{ cancelled: boolean; reservationId: string }>>;
}
