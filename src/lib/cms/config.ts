import { SanityClientConfig } from "./types";

export function getSanityConfig(): {
  isConfigured: boolean;
  config: SanityClientConfig;
  missingEnvVars: string[];
} {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-08-17";
  const token = process.env.SANITY_API_READ_TOKEN || "";
  const useCdn = process.env.NODE_ENV === "production";

  const missingEnvVars: string[] = [];
  if (!projectId) {
    missingEnvVars.push("NEXT_PUBLIC_SANITY_PROJECT_ID");
  }

  const isConfigured = Boolean(projectId && dataset);

  return {
    isConfigured,
    config: {
      projectId,
      dataset,
      apiVersion,
      useCdn,
      token,
    },
    missingEnvVars,
  };
}
