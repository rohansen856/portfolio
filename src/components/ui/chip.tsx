import { cn } from "@/lib/utils"
import { BrandIcon } from "@/components/icons/brand"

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

/** Figma: SkillChip - monochrome logo + label. */
export function SkillChip({ name }: { name: string }) {
    return (
        <li className="inline-flex items-center gap-2.5 rounded-[10px] border border-line bg-surface px-3.5 py-2.5 text-body-s text-text transition-[border-color,background-color] duration-150 ease-out hover:border-line-strong hover:bg-surface-2">
            <BrandIcon name={name} size={18} />
            {name}
        </li>
    )
}
