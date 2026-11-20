import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Figma: SectionHeader - mono index + title. */
export function SectionHeader({ index, title, id }: { index: string; title: string; id?: string }) {
    return (
        <div className="flex flex-col gap-4" data-reveal>
            <p className="text-label text-accent">{index}</p>
            <h2 id={id} className="text-h2 text-text">
                {title}
            </h2>
        </div>
    )
}

type SectionProps = {
    id: string
    index: string
    title: string
    aside?: string
    children: ReactNode
    className?: string
    decoration?: ReactNode
}

/** Standard section shell: hairline top, 120px rhythm, header row with optional aside. */
export function Section({
    id,
    index,
    title,
    aside,
    children,
    className,
    decoration,
}: SectionProps) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn(
                "relative border-t border-line px-5 py-[72px] md:px-12 md:py-[120px]",
                className
            )}
        >
            {decoration}
            <div className="relative mx-auto flex max-w-[1344px] flex-col gap-7 md:gap-12">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <SectionHeader index={index} title={title} id={`${id}-title`} />
                    {aside ? (
                        <p
                            className="hidden max-w-[420px] text-body-m text-muted md:block"
                            data-reveal
                        >
                            {aside}
                        </p>
                    ) : null}
                </div>
                {children}
            </div>
        </section>
    )
}
