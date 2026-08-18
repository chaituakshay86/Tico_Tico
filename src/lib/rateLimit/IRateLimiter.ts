export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number;
}

export interface IRateLimiter {
  check(
    identifier: string,
    limit: number,
    windowSeconds: number
  ): Promise<RateLimitResult>;
}
