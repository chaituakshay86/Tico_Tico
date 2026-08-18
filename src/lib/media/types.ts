export interface MediaStorageConfig {
  region: string;
  bucket: string;
  prefix: string;
  cdnBaseUrl: string;
  isConfigured: boolean;
}

export interface StorageOptions {
  contentType?: string;
  isPrivate?: boolean;
}

export interface IMediaStorage {
  isConfigured(): boolean;
  getMediaUrl(keyOrUrl: string): string;
  generateObjectKey(filename: string, category?: string): string;
  upload(key: string, data: Buffer | Uint8Array, options?: StorageOptions): Promise<string>;
  delete(key: string): Promise<boolean>;
  exists(key: string): Promise<boolean>;
}
