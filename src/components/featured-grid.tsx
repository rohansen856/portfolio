import { Children, type ReactNode } from "react"

/** Grid of featured cards: one column on mobile, two on tablet, three on desktop. */
export function FeaturedGrid({ children }: { children: ReactNode }) {
    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Children.toArray(children).map((child, i) => (
                <div key={i} data-reveal className="flex">
                    {child}
                </div>
            ))}
        </div>
    )
}
