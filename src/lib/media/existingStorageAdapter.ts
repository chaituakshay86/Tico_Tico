import { IMediaStorage, StorageOptions } from "./types";

/**
 * Existing Storage Adapter
 * Preserves all current image URLs (Unsplash, Sanity, local /public assets)
 * exactly as they exist today without modifications or path rewrites.
 */
export class ExistingMediaStorageAdapter implements IMediaStorage {
  public isConfigured(): boolean {
    return true;
  }

  public getMediaUrl(keyOrUrl: string): string {
    return keyOrUrl;
  }

  public generateObjectKey(filename: string, category: string = "general"): string {
    const cleanFilename = filename.toLowerCase().replace(/[^a-z0-9.-]/g, "-");
    return `${category}/${cleanFilename}`;
  }

  public async upload(key: string, data: Buffer | Uint8Array, _options?: StorageOptions): Promise<string> {
    // Returns existing key / URL directly as a safe stub
    return this.getMediaUrl(key);
  }

  public async delete(_key: string): Promise<boolean> {
    return true;
  }

  public async exists(_key: string): Promise<boolean> {
    return true;
  }
}
