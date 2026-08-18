// CloudBeds Normalized Domain Types

export type CloudBedsReservationStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "CHECKED_IN"
  | "CHECKED_OUT"
  | "NO_SHOW";

export interface CloudBedsGuestInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country?: string;
}

export interface CloudBedsReservation {
  id: string;
  reservationRef: string;
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  totalAmount: number;
  currency: string;
  status: CloudBedsReservationStatus;
  guest: CloudBedsGuestInfo;
  specialRequests?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCloudBedsReservationParams {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  guest: CloudBedsGuestInfo;
  specialRequests?: string;
  idempotencyKey?: string;
}

export interface UpdateCloudBedsReservationParams {
  checkIn?: string;
  checkOut?: string;
  guestsCount?: number;
  status?: CloudBedsReservationStatus;
  specialRequests?: string;
}

export interface CloudBedsRoomAvailability {
  roomId: string;
  roomName: string;
  date: string;
  availableCount: number;
  pricePerNight: number;
  currency: string;
}

export interface CloudBedsPropertyAvailability {
  propertyId: string;
  checkIn: string;
  checkOut: string;
  isAvailable: boolean;
  rooms: CloudBedsRoomAvailability[];
}

export interface CloudBedsClientConfig {
  baseUrl: string;
  apiKey?: string;
  clientId?: string;
  clientSecret?: string;
  accessToken?: string;
  timeoutMs: number;
}
