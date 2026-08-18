import { describe, it } from "node:test";
import assert from "node:assert";
import { ExistingMediaStorageAdapter } from "../existingStorageAdapter";
import { S3MediaStorageAdapter } from "../s3MediaStorageAdapter";

describe("S3 Media Storage Abstraction & Readiness Tests", () => {
  it("1. Existing Media Storage Preservation: Preserves Unsplash and absolute asset URLs 100% unchanged", () => {
    const adapter = new ExistingMediaStorageAdapter();
    const unsplashUrl = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85";
    const localUrl = "/images/properties/villa-pacifica.jpg";

    assert.strictEqual(adapter.getMediaUrl(unsplashUrl), unsplashUrl);
    assert.strictEqual(adapter.getMediaUrl(localUrl), localUrl);
  });

  it("2. Object Key Generation: Generates clean category-prefixed object keys", () => {
    const adapter = new S3MediaStorageAdapter({
      prefix: "uploads",
      bucket: "ticotico-media-bucket",
      isConfigured: true,
    });

    const key = adapter.generateObjectKey("Villa Sunset Photo.JPG", "properties");
    assert.strictEqual(key.includes("uploads/properties/"), true);
    assert.strictEqual(key.includes("villa-sunset-photo.jpg"), true);
  });

  it("3. Cloudflare CDN Base URL: Formats CDN URLs correctly when configured", () => {
    const adapter = new S3MediaStorageAdapter({
      bucket: "ticotico-media",
      cdnBaseUrl: "https://cdn.ticoticocostarica.com",
      isConfigured: true,
    });

    const cdnUrl = adapter.getMediaUrl("properties/estate-hero.jpg");
    assert.strictEqual(cdnUrl, "https://cdn.ticoticocostarica.com/properties/estate-hero.jpg");

    // Full external HTTP URLs remain unchanged
    const externalUrl = "https://images.unsplash.com/photo-1540541338287-41700207dee6";
    assert.strictEqual(adapter.getMediaUrl(externalUrl), externalUrl);
  });

  it("4. S3 Endpoint Fallback: Returns S3 URL when CDN base URL is not set", () => {
    const adapter = new S3MediaStorageAdapter({
      region: "us-east-1",
      bucket: "ticotico-private-media",
      cdnBaseUrl: "",
      isConfigured: true,
    });

    const s3Url = adapter.getMediaUrl("experiences/yacht-tour.jpg");
    assert.strictEqual(s3Url, "https://ticotico-private-media.s3.us-east-1.amazonaws.com/experiences/yacht-tour.jpg");
  });

  it("5. Unconfigured S3 Fallback: Gracefully disables and uses ExistingMediaStorageAdapter", () => {
    const adapter = new S3MediaStorageAdapter({
      bucket: "",
      isConfigured: false,
    });

    assert.strictEqual(adapter.isConfigured(), false);
    const existingUrl = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750";
    assert.strictEqual(adapter.getMediaUrl(existingUrl), existingUrl);
  });

  it("6. Mocked S3 Operations: Upload, exists, and delete execute safely", async () => {
    const mockS3Client: any = {
      send: async (command: any) => {
        return { $metadata: { httpStatusCode: 200 } };
      },
    };

    const adapter = new S3MediaStorageAdapter(
      {
        bucket: "ticotico-media",
        cdnBaseUrl: "https://cdn.ticoticocostarica.com",
        isConfigured: true,
      },
      mockS3Client
    );

    const buffer = Buffer.from("fake-image-bytes");
    const uploadedUrl = await adapter.upload("properties/test.jpg", buffer);
    assert.strictEqual(uploadedUrl, "https://cdn.ticoticocostarica.com/properties/test.jpg");

    const exists = await adapter.exists("properties/test.jpg");
    assert.strictEqual(exists, true);

    const deleted = await adapter.delete("properties/test.jpg");
    assert.strictEqual(deleted, true);
  });
});
