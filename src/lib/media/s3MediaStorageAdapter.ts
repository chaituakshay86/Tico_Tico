import "server-only";
import { S3Client, PutObjectCommand, DeleteObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import { IMediaStorage, MediaStorageConfig, StorageOptions } from "./types";
import { ExistingMediaStorageAdapter } from "./existingStorageAdapter";

export class S3MediaStorageAdapter implements IMediaStorage {
  private client: S3Client | null = null;
  private config: MediaStorageConfig;
  private fallbackAdapter: IMediaStorage;

  constructor(customConfig?: Partial<MediaStorageConfig>, customClient?: S3Client | null) {
    this.fallbackAdapter = new ExistingMediaStorageAdapter();

    const region = customConfig?.region || process.env.AWS_REGION || "us-east-1";
    const bucket = customConfig?.bucket || process.env.AWS_S3_BUCKET || "";
    const prefix = customConfig?.prefix || process.env.AWS_S3_MEDIA_PREFIX || "media";
    const cdnBaseUrl = customConfig?.cdnBaseUrl || process.env.CLOUDFLARE_MEDIA_BASE_URL || "";
    const isConfigured = customConfig?.isConfigured ?? Boolean(bucket);

    this.config = {
      region,
      bucket,
      prefix,
      cdnBaseUrl,
      isConfigured,
    };

    if (customClient !== undefined) {
      this.client = customClient;
    } else if (typeof window === "undefined" && this.config.isConfigured) {
      try {
        this.client = new S3Client({ region: this.config.region });
      } catch (err) {
        console.warn("[S3MediaStorageAdapter] S3 client initialization failed, falling back:", err);
        this.client = null;
      }
    }
  }

  public isConfigured(): boolean {
    return Boolean(this.client && this.config.isConfigured);
  }

  public getMediaUrl(keyOrUrl: string): string {
    if (!keyOrUrl) return "";

    // If already a full HTTP/HTTPS URL, preserve it completely
    if (keyOrUrl.startsWith("http://") || keyOrUrl.startsWith("https://") || keyOrUrl.startsWith("/")) {
      return keyOrUrl;
    }

    if (this.config.cdnBaseUrl) {
      const cleanCdnUrl = this.config.cdnBaseUrl.replace(/\/$/, "");
      const cleanKey = keyOrUrl.replace(/^\//, "");
      return `${cleanCdnUrl}/${cleanKey}`;
    }

    if (this.config.bucket) {
      return `https://${this.config.bucket}.s3.${this.config.region}.amazonaws.com/${keyOrUrl}`;
    }

    return this.fallbackAdapter.getMediaUrl(keyOrUrl);
  }

  public generateObjectKey(filename: string, category: string = "properties"): string {
    const timestamp = Date.now();
    const cleanFilename = filename.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
    const prefix = this.config.prefix ? `${this.config.prefix}/` : "";
    return `${prefix}${category}/${timestamp}-${cleanFilename}`;
  }

  public async upload(key: string, data: Buffer | Uint8Array, options?: StorageOptions): Promise<string> {
    if (!this.isConfigured()) {
      return this.fallbackAdapter.upload(key, data, options);
    }

    try {
      const command = new PutObjectCommand({
        Bucket: this.config.bucket,
        Key: key,
        Body: data,
        ContentType: options?.contentType || "image/jpeg",
      });

      await this.client!.send(command);
      return this.getMediaUrl(key);
    } catch (err) {
      console.error("[S3MediaStorageAdapter] Non-fatal S3 upload error:", err instanceof Error ? err.message : err);
      return this.fallbackAdapter.upload(key, data, options);
    }
  }

  public async delete(key: string): Promise<boolean> {
    if (!this.isConfigured()) {
      return this.fallbackAdapter.delete(key);
    }

    try {
      const command = new DeleteObjectCommand({
        Bucket: this.config.bucket,
        Key: key,
      });

      await this.client!.send(command);
      return true;
    } catch (err) {
      console.error("[S3MediaStorageAdapter] Non-fatal S3 delete error:", err instanceof Error ? err.message : err);
      return false;
    }
  }

  public async exists(key: string): Promise<boolean> {
    if (!this.isConfigured()) {
      return this.fallbackAdapter.exists(key);
    }

    try {
      const command = new HeadObjectCommand({
        Bucket: this.config.bucket,
        Key: key,
      });

      await this.client!.send(command);
      return true;
    } catch {
      return false;
    }
  }
}

export const s3MediaStorageAdapter = new S3MediaStorageAdapter();
