import { cn } from "@/lib/utils"

/** Figma: Sticker - tilted label (from the "First Version" note reference). */
export function Sticker({
    children,
    className,
}: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <span
            className={cn(
                "inline-block -rotate-4 rounded-lg bg-text px-3 py-1.5 font-mono text-xs font-medium tracking-[0.04em] text-accent-ink shadow-[0_6px_16px_rgba(0,0,0,0.5)]",
                "transition-transform duration-250 ease-out group-hover/card:-translate-y-0.5 group-hover/card:-rotate-1",
                className
            )}
        >
            {children}
        </span>
    )
}
