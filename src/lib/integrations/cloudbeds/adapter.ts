import { CloudBedsClient } from "./client";
import {
  CloudBedsReservation,
  CreateCloudBedsReservationParams,
  UpdateCloudBedsReservationParams,
  CloudBedsPropertyAvailability,
} from "./types";

export interface ICloudBedsAdapter {
  isConfigured(): boolean;
  getMissingVariables(): string[];
  getReservations(): Promise<CloudBedsReservation[]>;
  getReservationById(id: string): Promise<CloudBedsReservation | null>;
  createReservation(params: CreateCloudBedsReservationParams): Promise<CloudBedsReservation>;
  updateReservation(id: string, params: UpdateCloudBedsReservationParams): Promise<CloudBedsReservation>;
  cancelReservation(id: string): Promise<boolean>;
  getPropertyAvailability(
    propertyId: string,
    checkIn: string,
    checkOut: string
  ): Promise<CloudBedsPropertyAvailability>;
}

export class CloudBedsAdapter implements ICloudBedsAdapter {
  private client: CloudBedsClient;

  constructor(client: CloudBedsClient = new CloudBedsClient()) {
    this.client = client;
  }

  public isConfigured(): boolean {
    return this.client.isConfigured();
  }

  public getMissingVariables(): string[] {
    return this.client.getMissingConfigVariables();
  }

  public async getReservations(): Promise<CloudBedsReservation[]> {
    if (!this.isConfigured()) return [];
    return this.client.request<CloudBedsReservation[]>("/getReservations");
  }

  public async getReservationById(id: string): Promise<CloudBedsReservation | null> {
    if (!this.isConfigured() || !id) return null;
    return this.client.request<CloudBedsReservation>(`/getReservation?id=${encodeURIComponent(id)}`);
  }

  public async createReservation(params: CreateCloudBedsReservationParams): Promise<CloudBedsReservation> {
    return this.client.request<CloudBedsReservation>("/postReservation", {
      method: "POST",
      body: params,
      idempotencyKey: params.idempotencyKey,
    });
  }

  public async updateReservation(
    id: string,
    params: UpdateCloudBedsReservationParams
  ): Promise<CloudBedsReservation> {
    return this.client.request<CloudBedsReservation>(`/putReservation?id=${encodeURIComponent(id)}`, {
      method: "PUT",
      body: params,
    });
  }

  public async cancelReservation(id: string): Promise<boolean> {
    const res = await this.client.request<{ success: boolean }>(`/postCancelReservation`, {
      method: "POST",
      body: { reservationId: id },
    });
    return Boolean(res?.success);
  }

  public async getPropertyAvailability(
    propertyId: string,
    checkIn: string,
    checkOut: string
  ): Promise<CloudBedsPropertyAvailability> {
    if (!this.isConfigured()) {
      return {
        propertyId,
        checkIn,
        checkOut,
        isAvailable: true,
        rooms: [],
      };
    }

    return this.client.request<CloudBedsPropertyAvailability>(
      `/getAvailability?propertyId=${encodeURIComponent(propertyId)}&checkIn=${encodeURIComponent(
        checkIn
      )}&checkOut=${encodeURIComponent(checkOut)}`
    );
  }
}
