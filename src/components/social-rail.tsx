import { links } from "@/content/links"
import { profile } from "@/content/profile"
import { BrandIcon } from "@/components/icons/brand"
import { brandColors } from "@/components/icons/brand-colors"
import { Mail } from "@/components/icons/ui"

const RAIL = ["GitHub", "LinkedIn", "X", "Medium", "Instagram", "LeetCode"]

/**
 * Fixed social rail on the right edge (desktop only), in the gutter outside the
 * 1344px content column. Marks use their brand colour (like the skill chips);
 * hover/focus tints the ring and lifts the button.
 */
export function SocialRail() {
    const items = RAIL.map((n) => links.find((l) => l.name === n)).filter((l) => l !== undefined)
    return (
        <nav
            aria-label="Social profiles"
            className="hero-in fixed right-2 bottom-0 z-40 hidden flex-col items-center gap-2 lg:flex xl:right-4"
            style={{ ["--i" as string]: 6 }}
        >
            <ul className="flex flex-col items-center gap-2">
                {[
                    ...items,
                    { name: "Email", handle: profile.email, href: `mailto:${profile.email}` },
                ].map((l) => (
                    <li key={l.name} className="group/rail relative">
                        <a
                            href={l.href}
                            {...(l.name === "Email"
                                ? {}
                                : { target: "_blank", rel: "noopener noreferrer me" })}
                            aria-label={
                                l.name === "Email"
                                    ? `Email ${profile.email}`
                                    : `${l.name} (${l.handle})`
                            }
                            style={{
                                ["--brand" as string]: brandColors[l.name] ?? "var(--color-text)",
                            }}
                            className="grid size-8 place-items-center rounded-full border border-line bg-bg/80 text-(--brand) backdrop-blur-sm transition-[border-color,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)] focus-visible:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]"
                        >
                            {l.name === "Email" ? (
                                <Mail size={15} />
                            ) : (
                                <BrandIcon name={l.name} size={15} />
                            )}
                        </a>
                        <span
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 right-full mr-2.5 translate-x-1 -translate-y-1/2 rounded-md border border-line bg-surface px-2 py-1 text-label whitespace-nowrap text-text opacity-0 transition-[opacity,transform] duration-150 ease-out group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100 group-hover/rail:translate-x-0 group-hover/rail:opacity-100"
                        >
                            {l.name}
                        </span>
                    </li>
                ))}
            </ul>
            <span aria-hidden className="h-20 w-px bg-line" />
        </nav>
    )
}
