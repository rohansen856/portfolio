import { cn } from "@/lib/utils"
import { ArrowUpRight, Doc, GitHub, Globe, Lock } from "@/components/icons/ui"

export type LinkKind = "website" | "github" | "docs" | "package" | "private"

const config: Record<LinkKind, { lead?: typeof Globe; trail?: boolean; label: string }> = {
    website: { lead: Globe, trail: true, label: "Website" },
    github: { lead: GitHub, label: "GitHub" },
    docs: { lead: Doc, label: "Docs" },
    package: { trail: true, label: "crates.io" },
    private: { lead: Lock, label: "Private repo" },
}

type Props = { kind: LinkKind; href?: string; label?: string; context?: string; className?: string }

/** Figma: LinkButton (Kind=Website|GitHub|Docs|Package|Private). */
export function LinkButton({ kind, href, label, context, className }: Props) {
    const c = config[kind]
    const Lead = c.lead
    const text = label ?? c.label
    const cls = cn(
        "inline-flex min-h-9 items-center gap-[7px] rounded-full px-[13px] py-2 text-body-s",
        kind === "website" && "bg-text text-accent-ink hover:bg-white",
        kind !== "website" &&
            kind !== "private" &&
            "border border-line-strong text-text hover:border-muted hover:bg-surface-2",
        kind === "private" && "border border-dashed border-line text-subtle",
        "transition-[background-color,border-color] duration-150 ease-out",
        className
    )
    const inner = (
        <>
            {Lead ? <Lead size={14} /> : null}
            <span>{text}</span>
            {c.trail ? <ArrowUpRight size={14} /> : null}
        </>
    )
    if (kind === "private" || !href) return <span className={cls}>{inner}</span>
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
            aria-label={context ? `${text} - ${context} (opens in a new tab)` : undefined}
        >
            {inner}
        </a>
    )
}
