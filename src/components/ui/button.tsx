import type { ComponentProps, ReactNode } from "react"

import { cn } from "@/lib/utils"
import { ArrowUpRight } from "@/components/icons/ui"

const styles = {
    primary: "bg-accent text-accent-ink hover:bg-[#ff6f3a]",
    ghost: "border border-line-strong text-text hover:border-muted hover:bg-surface",
}

type Props = Omit<ComponentProps<"a">, "children"> & {
    variant?: keyof typeof styles
    children: ReactNode
    icon?: ReactNode | false
}

/** Pill link button (Figma: Button/Primary, Button/Ghost). External links open in a new tab. */
export function ButtonLink({
    variant = "primary",
    children,
    icon,
    className,
    href = "#",
    ...rest
}: Props) {
    const external = /^https?:/.test(href)
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
                "group inline-flex min-h-11 items-center gap-2 rounded-full px-[18px] py-3 text-body-s font-medium",
                "transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
                styles[variant],
                className
            )}
            {...rest}
        >
            {children}
            {icon === false
                ? null
                : (icon ?? (
                      <ArrowUpRight className="transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  ))}
        </a>
    )
}
