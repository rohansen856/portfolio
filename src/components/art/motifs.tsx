import { cn } from "@/lib/utils"

/** Concentric orbit rings with an accent satellite (Figma: motif/orbit). */
export function Orbit({ className }: { className?: string }) {
    const rings: [number, number][] = [
        [120, 1],
        [190, 0.8],
        [260, 0.6],
        [318, 0.4],
    ]
    return (
        <svg
            viewBox="0 0 640 640"
            fill="none"
            aria-hidden
            className={cn("pointer-events-none", className)}
        >
            {rings.map(([r, o]) => (
                <circle key={r} cx="320" cy="320" r={r} stroke="#2E2E34" strokeOpacity={o} />
            ))}
            <circle cx="455" cy="185" r="6" fill="#FF5B1F" />
            <circle cx="130" cy="430" r="3" fill="#8A8A93" />
        </svg>
    )
}

/** Topographic contour lines, from the cloud line-art reference (Figma: motif/contours). */
const contourPaths = Array.from({ length: 9 }, (_, i) => {
    const y = 40 + i * 34
    let d = `M0 ${y}`
    for (let x = 0; x <= 720; x += 60) {
        const yy =
            y +
            Math.sin((x / 720) * Math.PI * 2 + i * 0.55) * (18 + i * 2) +
            Math.cos(x / 180 + i) * 6
        d += ` S${x - 30} ${yy.toFixed(1)} ${x} ${yy.toFixed(1)}`
    }
    return { d, o: 1 - i * 0.08 }
})

export function Contours({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 720 360"
            fill="none"
            aria-hidden
            className={cn("pointer-events-none", className)}
        >
            {contourPaths.map((p, i) => (
                <path key={i} d={p.d} stroke="#2E2E34" strokeOpacity={p.o} />
            ))}
        </svg>
    )
}

/** 24px dot grid (Figma: motif/dotgrid). Uses a pattern so it scales to any box. */
export function DotGrid({ className, id = "dots" }: { className?: string; id?: string }) {
    return (
        <svg aria-hidden className={cn("pointer-events-none", className)}>
            <defs>
                <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="8" cy="8" r="1.2" fill="#2E2E34" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
    )
}

/** Solid accent "sun" disc (samurai reference). */
export function Sun({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            className={cn("pointer-events-none rounded-full", className)}
            style={{ background: "linear-gradient(180deg, #FF6B33 0%, #D9400F 100%)" }}
        />
    )
}
