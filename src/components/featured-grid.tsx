"use client"

import { Children, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

const MOBILE_VISIBLE = 2

/** Grid of featured cards; on small screens shows two with a reveal control (Figma mobile). */
export function FeaturedGrid({ children }: { children: ReactNode }) {
    const [all, setAll] = useState(false)
    const items = Children.toArray(children)
    const rest = items.length - MOBILE_VISIBLE
    return (
        <>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {items.map((child, i) => (
                    <div
                        key={i}
                        data-reveal
                        className={cn("flex", i >= MOBILE_VISIBLE && !all && "hidden md:flex")}
                    >
                        {child}
                    </div>
                ))}
            </div>
            {!all && rest > 0 ? (
                <button
                    type="button"
                    onClick={() => setAll(true)}
                    className="-mt-2 self-start text-label text-muted md:hidden"
                >
                    + {rest} more featured →
                </button>
            ) : null}
        </>
    )
}
