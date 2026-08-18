import { Property } from "@/data/mockData";
import {
  CloudBedsReservationPayload,
  CloudBedsReservationResult,
  PropertyAvailabilityResult,
  PropertyPricingResult,
} from "../types/integrationTypes";

export interface RawCloudBedsProperty {
  propertyID: string;
  propertyName: string;
  propertyDescription?: string;
  propertyAddress?: string;
  propertyCity?: string;
  rooms?: Array<{
    roomTypeName: string;
    maxGuests: number;
    bedrooms: number;
    bathrooms: number;
  }>;
  ratePerNight?: number;
}

export interface RawCloudBedsReservation {
  reservationID: string;
  subID?: string;
  status: string;
  startDate: string;
  endDate: string;
  total: number;
  dateCreated?: string;
}

export function mapCloudBedsToProperty(raw: RawCloudBedsProperty): Property {
  const firstRoom = raw.rooms?.[0];
  return {
    id: raw.propertyID,
    title: raw.propertyName,
    tagline: raw.propertyDescription || "Exclusive Costa Rica Estate",
    location: raw.propertyCity ? `${raw.propertyCity}, Costa Rica` : "Guanacaste, Costa Rica",
    region: "papagayo",
    pricePerNight: raw.ratePerNight || 2500,
    bedrooms: firstRoom?.bedrooms || 4,
    bathrooms: firstRoom?.bathrooms || 4.5,
    maxGuests: firstRoom?.maxGuests || 8,
    rating: 4.95,
    reviewsCount: 24,
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    ],
    description: raw.propertyDescription || "Ultra-luxury sanctuary",
    highlights: ["Private Pool", "Helipad", "Ocean View"],
    amenities: ["Infinity Pool", "Private Chef", "Concierge"],
  };
}

export function mapCloudBedsReservationToResult(
  raw: RawCloudBedsReservation
): CloudBedsReservationResult {
  let mappedStatus: "PENDING" | "CONFIRMED" | "CANCELLED" = "PENDING";
  const rawStatus = (raw.status || "").toLowerCase();
  if (rawStatus === "confirmed" || rawStatus === "checked_in") {
    mappedStatus = "CONFIRMED";
  } else if (rawStatus === "canceled" || rawStatus === "cancelled") {
    mappedStatus = "CANCELLED";
  }

  return {
    reservationId: raw.reservationID,
    cloudBedsReference: raw.subID || `CB-${raw.reservationID}`,
    status: mappedStatus,
    checkIn: raw.startDate,
    checkOut: raw.endDate,
    totalAmount: Number(raw.total) || 0,
    createdAt: raw.dateCreated || new Date().toISOString(),
  };
}

export function mapAvailabilityQueryResult(
  propertyId: string,
  isAvailable: boolean,
  conflictingDates: string[] = []
): PropertyAvailabilityResult {
  return {
    propertyId,
    isAvailable,
    availableRooms: isAvailable ? 1 : 0,
    conflictingDates,
  };
}

export function mapPricingQueryResult(
  propertyId: string,
  pricePerNight: number,
  nights: number,
  taxRate = 0.13
): PropertyPricingResult {
  const subtotal = Math.round(pricePerNight * nights * 100) / 100;
  const taxesAndFees = Math.round(subtotal * taxRate * 100) / 100;
  const totalAmount = Math.round((subtotal + taxesAndFees) * 100) / 100;

  return {
    propertyId,
    pricePerNight,
    nights,
    subtotal,
    taxesAndFees,
    totalAmount,
    currency: "USD",
  };
}
