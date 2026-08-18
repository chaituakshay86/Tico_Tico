// Enum-like constants for Prisma types
export const BookingStatusEnum = {
  PENDING: "PENDING" as const,
  CONFIRMED: "CONFIRMED" as const,
  CANCELLED: "CANCELLED" as const,
  COMPLETED: "COMPLETED" as const,
};

export const PaymentStatusEnum = {
  PENDING: "PENDING" as const,
  PAID: "PAID" as const,
  REFUNDED: "REFUNDED" as const,
  FAILED: "FAILED" as const,
};

export const PaymentMethodEnum = {
  CREDIT_CARD: "CREDIT_CARD" as const,
  UPI: "UPI" as const,
  BANK_TRANSFER: "BANK_TRANSFER" as const,
};

export const RoleEnum = {
  GUEST: "GUEST" as const,
  CONCIERGE: "CONCIERGE" as const,
  ADMIN: "ADMIN" as const,
  OWNER: "OWNER" as const,
};

// Type definitions
export type BookingStatus = typeof BookingStatusEnum[keyof typeof BookingStatusEnum];
export type PaymentStatus = typeof PaymentStatusEnum[keyof typeof PaymentStatusEnum];
export type PaymentMethod = typeof PaymentMethodEnum[keyof typeof PaymentMethodEnum];
export type Role = typeof RoleEnum[keyof typeof RoleEnum];
