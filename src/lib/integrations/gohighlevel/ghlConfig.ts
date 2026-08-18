export interface GhlConfig {
  apiUrl: string;
  apiKey: string;
  locationId: string;
  timeoutMs: number;
  isConfigured: boolean;
}

export function getGhlConfig(): GhlConfig {
  const apiUrl =
    process.env.GOHIGHLEVEL_API_URL ||
    process.env.GOHIGHLEVEL_API_BASE_URL ||
    "https://rest.gohighlevel.com/v1";
  const apiKey = process.env.GOHIGHLEVEL_API_KEY || "";
  const locationId = process.env.GOHIGHLEVEL_LOCATION_ID || "";
  const timeoutMs = parseInt(
    process.env.GOHIGHLEVEL_TIMEOUT_MS || "10000",
    10
  );

  return {
    apiUrl,
    apiKey,
    locationId,
    timeoutMs,
    isConfigured: Boolean(apiKey && locationId),
  };
}

