import { cn } from "@/lib/utils"
import { BrandIcon } from "@/components/icons/brand"
import { brandColors } from "@/components/icons/brand-colors"

/** Figma: Chip - small mono tag. */
export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-md border border-line bg-surface px-2.5 py-[5px] text-mono-s text-muted",
                className
            )}
        >
            {children}
        </span>
    )
}

/** Figma: SkillChip - brand-coloured logo, brand-tinted border, neutral label. */
export function SkillChip({ name }: { name: string }) {
    const brand = brandColors[name] ?? "var(--color-muted)"
    return (
        <li
            style={{ ["--brand" as string]: brand }}
            className="inline-flex items-center gap-2.5 rounded-[10px] border border-[color-mix(in_oklab,var(--brand)_40%,transparent)] bg-[color-mix(in_oklab,var(--brand)_6%,var(--color-surface))] px-3.5 py-2.5 text-body-s text-text transition-[border-color,background-color] duration-150 ease-out hover:border-[color-mix(in_oklab,var(--brand)_75%,transparent)] hover:bg-[color-mix(in_oklab,var(--brand)_12%,var(--color-surface))]"
        >
            <span className="text-(--brand)">
                <BrandIcon name={name} size={18} />
            </span>
            {name}
        </li>
    )
}
