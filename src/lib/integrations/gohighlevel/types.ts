// Normalized CRM Types for GoHighLevel Integration

export type CRMCustomValue = string | number | boolean | null;

export interface CRMContact {
  id: string;
  locationId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country?: string;
  tags?: string[];
  customFields?: Record<string, CRMCustomValue>;
  dateAdded?: string;
  dateUpdated?: string;
}

export interface CRMContactCreateInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  country?: string;
  tags?: string[];
  customFields?: Record<string, CRMCustomValue>;
}

export interface CRMContactUpdateInput {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  country?: string;
  tags?: string[];
  customFields?: Record<string, CRMCustomValue>;
}

export interface CRMContactSearchInput {
  email?: string;
  phone?: string;
  query?: string;
  limit?: number;
}

export type CRMTag = string;

export interface ReservationContextInput {
  bookingReference: string;
  propertyName: string;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
}

export interface GoHighLevelClientConfig {
  baseUrl: string;
  apiKey?: string;
  locationId?: string;
  timeoutMs: number;
}

