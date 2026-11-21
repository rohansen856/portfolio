"use client"

import { useEffect, useRef, useState } from "react"

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Counts from 0 to `value` once, when first visible. Respects reduced motion. */
export function CountUp({
    value,
    suffix = "",
    duration = 900,
}: {
    value: number
    suffix?: string
    duration?: number
}) {
    const ref = useRef<HTMLSpanElement>(null)
    const [n, setN] = useState(value)

    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let raf = 0
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return
                io.disconnect()
                const start = performance.now()
                const tick = (now: number) => {
                    const t = Math.min(1, (now - start) / duration)
                    setN(Math.round(easeOut(t) * value))
                    if (t < 1) raf = requestAnimationFrame(tick)
                }
                setN(0)
                raf = requestAnimationFrame(tick)
            },
            { threshold: 0.4 }
        )
        io.observe(el)
        return () => {
            io.disconnect()
            cancelAnimationFrame(raf)
        }
    }, [value, duration])

    return (
        <span ref={ref}>
            {n.toLocaleString("en-US")}
            {suffix}
        </span>
    )
}
