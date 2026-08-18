export interface CloudBedsConfig {
  apiUrl: string;
  apiKey: string;
  propertyId: string;
  isConfigured: boolean;
}

export function getCloudBedsConfig(): CloudBedsConfig {
  const apiUrl = process.env.CLOUDBEDS_API_URL || "https://api.cloudbeds.com/api/v1.2";
  const apiKey = process.env.CLOUDBEDS_API_KEY || "";
  const propertyId = process.env.CLOUDBEDS_PROPERTY_ID || "";

  return {
    apiUrl,
    apiKey,
    propertyId,
    isConfigured: Boolean(apiKey && propertyId),
  };
}
