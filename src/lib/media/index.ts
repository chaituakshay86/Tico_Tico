export * from "./types";
export * from "./existingStorageAdapter";
export * from "./s3MediaStorageAdapter";

import { IMediaStorage } from "./types";
import { s3MediaStorageAdapter } from "./s3MediaStorageAdapter";
import { ExistingMediaStorageAdapter } from "./existingStorageAdapter";

export const mediaStorage: IMediaStorage = s3MediaStorageAdapter.isConfigured()
  ? s3MediaStorageAdapter
  : new ExistingMediaStorageAdapter();
