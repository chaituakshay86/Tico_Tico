import { NextRequest, NextResponse } from "next/server";
import { IRateLimiter, RateLimitResult } from "./IRateLimiter";

interface MemoryEntry {
  timestamps: number[];
}

export class MemoryRateLimiter implements IRateLimiter {
  private store: Map<string, MemoryEntry> = new Map();

  async check(
    identifier: string,
    limit: number,
    windowSeconds: number
  ): Promise<RateLimitResult> {
    const now = Date.now();
    const windowMs = windowSeconds * 1000;
    const windowStart = now - windowMs;

    let entry = this.store.get(identifier);
    if (!entry) {
      entry = { timestamps: [] };
      this.store.set(identifier, entry);
    }

    // Filter timestamps within the current window
    entry.timestamps = entry.timestamps.filter((ts) => ts > windowStart);

    if (entry.timestamps.length >= limit) {
      const oldest = entry.timestamps[0];
      const resetMs = oldest + windowMs - now;
      const resetSeconds = Math.max(1, Math.ceil(resetMs / 1000));

      return {
        allowed: false,
        limit,
        remaining: 0,
        resetSeconds,
      };
    }

    entry.timestamps.push(now);
    const remaining = limit - entry.timestamps.length;

    return {
      allowed: true,
      limit,
      remaining,
      resetSeconds: windowSeconds,
    };
  }
}

export const defaultRateLimiter: IRateLimiter = new MemoryRateLimiter();

export function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}

export async function enforceRateLimit(
  request: NextRequest,
  endpointKey: string,
  limit = 5,
  windowSeconds = 60,
  limiter: IRateLimiter = defaultRateLimiter
): Promise<NextResponse | null> {
  const clientIp = getClientIp(request);
  const identifier = `${endpointKey}:${clientIp}`;

  const result = await limiter.check(identifier, limit, windowSeconds);

  if (!result.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please try again later.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.resetSeconds),
          "X-RateLimit-Limit": String(result.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(result.resetSeconds),
        },
      }
    );
  }

  return null;
}
