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
    globalForRedis.redis = url
        ? new Redis(url, { maxRetriesPerRequest: 2, enableOfflineQueue: false, lazyConnect: false })
        : null
    return globalForRedis.redis
}
