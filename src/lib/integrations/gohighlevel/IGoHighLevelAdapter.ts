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

export interface IGoHighLevelAdapter {
  isConfigured(): boolean;
  getMissingVariables(): string[];

  // Core Justified Capabilities
  createContact(
    input: CRMContactCreateInput
  ): Promise<IntegrationResponse<CRMContact>>;

  updateContact(
    id: string,
    input: CRMContactUpdateInput
  ): Promise<IntegrationResponse<CRMContact>>;

  getContact(
    email: string
  ): Promise<IntegrationResponse<CRMContact | null>>;

  associateReservationContext(
    contactId: string,
    reservationDetails: ReservationContextInput
  ): Promise<IntegrationResponse<{ synced: boolean; contactId: string }>>;

  // Helper & Search Methods
  getContactById(
    id: string
  ): Promise<IntegrationResponse<CRMContact | null>>;

  searchContacts(
    searchInput: CRMContactSearchInput
  ): Promise<IntegrationResponse<CRMContact[]>>;

  addContactTag(
    id: string,
    tag: CRMTag
  ): Promise<IntegrationResponse<CRMContact>>;

  removeContactTag(
    id: string,
    tag: CRMTag
  ): Promise<IntegrationResponse<CRMContact>>;

  // Legacy Payload Support
  createOrUpdateContact(
    payload: GhlContactPayload
  ): Promise<IntegrationResponse<GhlContactResult>>;

  getContactByEmail(
    email: string
  ): Promise<IntegrationResponse<GhlContactResult>>;

  syncReservationContext(
    contactId: string,
    reservationDetails: ReservationContextInput
  ): Promise<IntegrationResponse<{ synced: boolean; contactId: string }>>;
}
