import { CloudBedsAdapter, ICloudBedsAdapter } from "./cloudbeds/adapter";
import {
  CloudBedsReservation,
  CreateCloudBedsReservationParams,
  UpdateCloudBedsReservationParams,
  CloudBedsPropertyAvailability,
} from "./cloudbeds/types";
import { GoHighLevelAdapter, IGoHighLevelAdapter } from "./gohighlevel/adapter";
import {
  CRMContact,
  CRMContactCreateInput,
  CRMContactUpdateInput,
  CRMContactSearchInput,
  CRMTag,
} from "./gohighlevel/types";
import { PaymentAdapter, IPaymentAdapter } from "./payments/adapter";
import {
  PaymentIntent,
  PaymentIntentCreateInput,
  PaymentResult,
  Refund,
  RefundInput,
  WebhookEvent,
} from "./payments/types";
import { GoogleBusinessProfileAdapter, IGoogleBusinessProfileAdapter } from "./google-business-profile/adapter";
import {
  BusinessProfile,
  BusinessLocation,
  BusinessReview,
  ReviewSummary,
} from "./google-business-profile/types";

/**
 * Domain-Facing Integration Gateway Abstraction
 * Isolates domain services from CloudBeds, GoHighLevel, Payment Provider, and Google Business Profile specific API models or transport details.
 */
export class IntegrationGateway {
  private cloudBedsAdapter: ICloudBedsAdapter;
  private goHighLevelAdapter: IGoHighLevelAdapter;
  private paymentAdapter: IPaymentAdapter;
  private googleAdapter: IGoogleBusinessProfileAdapter;

  constructor(
    cloudBedsAdapter: ICloudBedsAdapter = new CloudBedsAdapter(),
    goHighLevelAdapter: IGoHighLevelAdapter = new GoHighLevelAdapter(),
    paymentAdapter: IPaymentAdapter = new PaymentAdapter(),
    googleAdapter: IGoogleBusinessProfileAdapter = new GoogleBusinessProfileAdapter()
  ) {
    this.cloudBedsAdapter = cloudBedsAdapter;
    this.goHighLevelAdapter = goHighLevelAdapter;
    this.paymentAdapter = paymentAdapter;
    this.googleAdapter = googleAdapter;
  }

  // --- CloudBeds Methods ---
  public isCloudBedsAvailable(): boolean {
    return this.cloudBedsAdapter.isConfigured();
  }

  public getMissingCloudBedsConfig(): string[] {
    return this.cloudBedsAdapter.getMissingVariables();
  }

  public async getReservations(): Promise<CloudBedsReservation[]> {
    return this.cloudBedsAdapter.getReservations();
  }

  public async getReservationById(id: string): Promise<CloudBedsReservation | null> {
    return this.cloudBedsAdapter.getReservationById(id);
  }

  public async createReservation(params: CreateCloudBedsReservationParams): Promise<CloudBedsReservation> {
    return this.cloudBedsAdapter.createReservation(params);
  }

  public async updateReservation(id: string, params: UpdateCloudBedsReservationParams): Promise<CloudBedsReservation> {
    return this.cloudBedsAdapter.updateReservation(id, params);
  }

  public async cancelReservation(id: string): Promise<boolean> {
    return this.cloudBedsAdapter.cancelReservation(id);
  }

  public async checkAvailability(
    propertyId: string,
    checkIn: string,
    checkOut: string
  ): Promise<CloudBedsPropertyAvailability> {
    return this.cloudBedsAdapter.getPropertyAvailability(propertyId, checkIn, checkOut);
  }

  // --- GoHighLevel CRM Methods ---
  public isGoHighLevelAvailable(): boolean {
    return this.goHighLevelAdapter.isConfigured();
  }

  public getMissingGoHighLevelConfig(): string[] {
    return this.goHighLevelAdapter.getMissingVariables();
  }

  public async getCrmContact(email: string): Promise<CRMContact | null> {
    const res = await this.goHighLevelAdapter.getContact(email);
    return res.success ? (res.data ?? null) : null;
  }

  public async getCrmContactById(id: string): Promise<CRMContact | null> {
    const res = await this.goHighLevelAdapter.getContactById(id);
    return res.success ? (res.data ?? null) : null;
  }

  public async createCrmContact(input: CRMContactCreateInput): Promise<CRMContact> {
    const res = await this.goHighLevelAdapter.createContact(input);
    if (!res.success || !res.data) {
      throw new Error(res.error || "Failed to create CRM contact");
    }
    return res.data;
  }

  public async updateCrmContact(id: string, input: CRMContactUpdateInput): Promise<CRMContact> {
    const res = await this.goHighLevelAdapter.updateContact(id, input);
    if (!res.success || !res.data) {
      throw new Error(res.error || "Failed to update CRM contact");
    }
    return res.data;
  }

  public async searchCrmContacts(searchInput: CRMContactSearchInput): Promise<CRMContact[]> {
    const res = await this.goHighLevelAdapter.searchContacts(searchInput);
    return res.success && res.data ? res.data : [];
  }

  public async addCrmContactTag(id: string, tag: CRMTag): Promise<CRMContact> {
    const res = await this.goHighLevelAdapter.addContactTag(id, tag);
    if (!res.success || !res.data) {
      throw new Error(res.error || "Failed to add CRM contact tag");
    }
    return res.data;
  }

  public async removeCrmContactTag(id: string, tag: CRMTag): Promise<CRMContact> {
    const res = await this.goHighLevelAdapter.removeContactTag(id, tag);
    if (!res.success || !res.data) {
      throw new Error(res.error || "Failed to remove CRM contact tag");
    }
    return res.data;
  }

  // --- Payment Gateway Methods ---
  public isPaymentProviderAvailable(): boolean {
    return this.paymentAdapter.isConfigured();
  }

  public getMissingPaymentConfig(): string[] {
    return this.paymentAdapter.getMissingVariables();
  }

  public async createPaymentIntent(input: PaymentIntentCreateInput): Promise<PaymentIntent> {
    return this.paymentAdapter.createPaymentIntent(input);
  }

  public async getPaymentStatus(paymentIntentId: string): Promise<PaymentIntent | null> {
    return this.paymentAdapter.getPaymentStatus(paymentIntentId);
  }

  public async capturePayment(paymentIntentId: string): Promise<PaymentResult> {
    return this.paymentAdapter.capturePayment(paymentIntentId);
  }

  public async cancelPayment(paymentIntentId: string): Promise<PaymentResult> {
    return this.paymentAdapter.cancelPayment(paymentIntentId);
  }

  public async refundPayment(input: RefundInput): Promise<Refund> {
    return this.paymentAdapter.refundPayment(input);
  }

  public verifyPaymentWebhook(rawBody: string, signature: string): boolean {
    return this.paymentAdapter.verifyWebhookSignature(rawBody, signature);
  }

  public parsePaymentWebhook(rawBody: string, signature: string): WebhookEvent | null {
    return this.paymentAdapter.parseWebhookEvent(rawBody, signature);
  }

  // --- Google Business Profile Methods ---
  public isGoogleBusinessProfileAvailable(): boolean {
    return this.googleAdapter.isConfigured();
  }

  public getMissingGoogleBusinessProfileConfig(): string[] {
    return this.googleAdapter.getMissingVariables();
  }

  public async getGoogleBusinessProfile(): Promise<BusinessProfile | null> {
    return this.googleAdapter.getBusinessProfile();
  }

  public async getGoogleLocations(): Promise<BusinessLocation[]> {
    return this.googleAdapter.getLocations();
  }

  public async getGoogleReviews(): Promise<BusinessReview[]> {
    return this.googleAdapter.getReviews();
  }

  public async getGoogleReviewById(reviewId: string): Promise<BusinessReview | null> {
    return this.googleAdapter.getReviewById(reviewId);
  }

  public async replyToGoogleReview(reviewId: string, replyComment: string): Promise<BusinessReview> {
    return this.googleAdapter.replyToReview(reviewId, replyComment);
  }

  public async getGoogleReviewSummary(): Promise<ReviewSummary> {
    return this.googleAdapter.getReviewSummary();
  }
}

// Global Singleton Integration Gateway Instance
export const integrationGateway = new IntegrationGateway();
