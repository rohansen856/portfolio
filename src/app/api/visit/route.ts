import { NextResponse } from "next/server"

import { getRedis } from "@/lib/redis"

const KEY = "portfolio:visit_count"

export const dynamic = "force-dynamic"

function isLocal(req: Request) {
    const host = req.headers.get("host") ?? ""
    return host.startsWith("localhost") || host.startsWith("127.0.0.1")
}

async function respond(op: "read" | "incr", req: Request) {
    const redis = getRedis()
    if (!redis) return NextResponse.json({ count: null }, { status: 200 })
    try {
        const count =
            op === "incr" && !isLocal(req)
                ? await redis.incr(KEY)
                : Number((await redis.get(KEY)) ?? 0)
        return NextResponse.json({ count }, { headers: { "Cache-Control": "no-store" } })
    } catch {
        return NextResponse.json({ count: null }, { status: 200 })
    }
}

/** Read the current count without incrementing. */
export function GET(req: Request) {
    return respond("read", req)
}

/** Count a visit (the client calls this once per browser session). */
export function POST(req: Request) {
    return respond("incr", req)
}
