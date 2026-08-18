/**
 * Sensitive field key patterns to redact from log objects.
 */
const SENSITIVE_KEYS = [
  "password",
  "token",
  "authorization",
  "cookie",
  "secret",
  "apikey",
  "accesstoken",
  "refreshtoken",
  "jwt",
  "cardnumber",
  "cvv",
  "creditcard",
  "paymentcredentials",
  "secretaccesskey",
];

export function sanitizeLogObject<T>(data: T): T {
  if (data === null || data === undefined) return data;
  if (typeof data !== "object") return data;

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeLogObject(item)) as unknown as T;
  }

  const sanitized: Record<string, any> = {};
  for (const [key, value] of Object.entries(data)) {
    const lowerKey = key.toLowerCase();
    const isSensitive = SENSITIVE_KEYS.some((pattern) => lowerKey.includes(pattern));

    if (isSensitive) {
      sanitized[key] = "[REDACTED]";
    } else if (typeof value === "object" && value !== null) {
      sanitized[key] = sanitizeLogObject(value);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized as T;
}
