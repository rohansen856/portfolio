import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge about the custom type-scale utilities in globals.css,
// otherwise `text-label` and `text-muted` look like conflicting text colours.
const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            "font-size": [
                {
                    text: [
                        "display-xl",
                        "display-l",
                        "h2",
                        "h3",
                        "body-l",
                        "body-m",
                        "body-s",
                        "label",
                        "mono-s",
                        "stat",
                    ],
                },
            ],
        },
    },
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]

/** "2025-07" -> { m: "JUL", y: "2025" } */
function parseYm(ym: string) {
    const [y, m] = ym.split("-")
    return { y, m: MONTHS[Number(m) - 1] }
}

/**
 * Compact date range used across the site, e.g.
 * "APR 2026 - NOW", "DEC 2025 - MAR 2026", "JUL - OCT 2025".
 */
export function formatRange(start: string, end: string | null) {
    const s = parseYm(start)
    if (!end) return `${s.m} ${s.y} - NOW`
    const e = parseYm(end)
    return s.y === e.y ? `${s.m} - ${e.m} ${e.y}` : `${s.m} ${s.y} - ${e.m} ${e.y}`
}

/** Strip protocol and trailing slash for display: "https://uniconn.live/" -> "uniconn.live" */
export function displayUrl(url: string) {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "")
}
