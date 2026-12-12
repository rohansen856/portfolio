import "server-only"

import Redis from "ioredis"

const globalForRedis = globalThis as unknown as { redis?: Redis | null }

/**
 * Lazily created, process-wide Redis client. Returns null when REDIS_URL
 * is not configured so the site still renders (the visit counter hides).
 */
export function getRedis(): Redis | null {
    if (globalForRedis.redis !== undefined) return globalForRedis.redis
    const url = process.env.REDIS_URL
    // Commands queue while the first (cold) connection is being established;
    // connectTimeout + maxRetriesPerRequest bound how long a request can wait.
    globalForRedis.redis = url
        ? new Redis(url, { maxRetriesPerRequest: 1, connectTimeout: 10_000 })
        : null
    return globalForRedis.redis
}
