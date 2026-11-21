"use client"

import { useEffect, useState } from "react"

import { CountUp } from "@/components/count-up"

/** Live visit counter: counts a visit once per browser session, then shows the total. */
export function VisitStat() {
    const [count, setCount] = useState<number | null | undefined>(undefined)

    useEffect(() => {
        const counted = sessionStorage.getItem("rcsen:visited") === "1"
        fetch("/api/visit", { method: counted ? "GET" : "POST" })
            .then((r) => r.json() as Promise<{ count: number | null }>)
            .then(({ count }) => {
                if (!counted) sessionStorage.setItem("rcsen:visited", "1")
                setCount(count)
            })
            .catch(() => setCount(null))
    }, [])

    return (
        <span aria-live="polite">
            {typeof count === "number" ? (
                <CountUp value={count} />
            ) : (
                <span className="text-subtle">{count === null ? "-" : "···"}</span>
            )}
        </span>
    )
}
