"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { links, nav } from "@/content/links"
import { profile } from "@/content/profile"
import { cn } from "@/lib/utils"
import { ButtonLink } from "@/components/ui/button"
import { BrandIcon } from "@/components/icons/brand"
import { brandColors } from "@/components/icons/brand-colors"
import { Menu } from "@/components/icons/ui"

const ids = nav.map((n) => n.id)

const menuSocials = [
    ...links,
    {
        name: "Email",
        handle: profile.email,
        href: `mailto:${profile.email}`,
        kind: "social" as const,
    },
]

function useActiveSection() {
    const [active, setActive] = useState<string | null>(null)
    useEffect(() => {
        const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
        const io = new IntersectionObserver(
            (entries) => {
                for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
            },
            { rootMargin: "-45% 0px -50% 0px" }
        )
        els.forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])
    return active
}

export function SiteNav() {
    const active = useActiveSection()
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [bar, setBar] = useState<{ x: number; visible: boolean }>({
        x: 0,
        visible: false,
    })
    const menuButton = useRef<HTMLButtonElement>(null)
    const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
    const listRef = useRef<HTMLUListElement>(null)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    // Slide the 16px accent bar under the active link (transform only).
    useLayoutEffect(() => {
        const link = active ? linkRefs.current[active] : null
        const list = listRef.current
        if (!link || !list) return setBar((b) => ({ ...b, visible: false }))
        const l = link.getBoundingClientRect()
        const p = list.getBoundingClientRect()
        setBar({ x: l.left - p.left + l.width / 2 - 8, visible: true })
    }, [active])

    useEffect(() => {
        if (!open) return
        const trigger = menuButton.current
        const prev = document.body.style.overflow
        document.body.style.overflow = "hidden"
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
        window.addEventListener("keydown", onKey)
        return () => {
            document.body.style.overflow = prev
            window.removeEventListener("keydown", onKey)
            trigger?.focus()
        }
    }, [open])

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 z-50 border-b border-line transition-[background-color,backdrop-filter] duration-250 ease-out",
                    scrolled ? "bg-bg/80 backdrop-blur-md" : "bg-bg"
                )}
            >
                <div className="mx-auto flex h-[60px] items-center justify-between px-5 md:h-[72px] md:px-12">
                    <a href="#top" className="flex items-center gap-2.5 rounded-sm">
                        <span aria-hidden className="size-2 rounded-full bg-accent" />
                        <span className="text-body-m text-text">rohan sen</span>
                        <span className="hidden text-mono-s text-subtle md:inline">/ rcsen</span>
                        <span className="sr-only"> - back to top</span>
                    </a>

                    <nav aria-label="Sections" className="hidden lg:block">
                        <ul ref={listRef} className="relative flex items-center gap-1 pb-2">
                            {nav.map((item) => (
                                <li key={item.id}>
                                    <a
                                        ref={(el) => {
                                            linkRefs.current[item.id] = el
                                        }}
                                        href={`#${item.id}`}
                                        aria-current={active === item.id ? "true" : undefined}
                                        className={cn(
                                            "block px-3 py-1.5 text-body-s transition-colors duration-150 ease-out",
                                            active === item.id
                                                ? "text-text"
                                                : "text-muted hover:text-text"
                                        )}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                            <span
                                aria-hidden
                                className={cn(
                                    "absolute bottom-0.5 left-0 h-0.5 w-4 rounded-full bg-accent transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
                                    bar.visible ? "opacity-100" : "opacity-0"
                                )}
                                style={{ transform: `translateX(${bar.x}px)` }}
                            />
                        </ul>
                    </nav>

                    <div className="hidden lg:block">
                        <ButtonLink href={profile.resume}>Résumé</ButtonLink>
                    </div>

                    <button
                        ref={menuButton}
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        className="flex min-h-10 items-center gap-2 rounded-full border border-line-strong px-3.5 text-label text-text lg:hidden"
                    >
                        Menu <Menu size={14} />
                    </button>
                </div>
            </header>

            <div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                inert={!open}
                data-open={open}
                className={cn(
                    "group/menu fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-bg px-5 pt-6 pb-8 transition-[opacity,visibility] duration-250 ease-out lg:hidden",
                    open ? "visible opacity-100" : "invisible opacity-0"
                )}
            >
                <div className="flex items-center justify-between pb-6">
                    <span className="text-body-m">rohan sen</span>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="min-h-10 px-1 text-label text-text"
                    >
                        Close ✕
                    </button>
                </div>
                <ul className="flex flex-col gap-1">
                    {nav.map((item, i) => (
                        <li
                            key={item.id}
                            className="translate-y-2 opacity-0 transition-[opacity,transform] duration-250 ease-out group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 motion-reduce:translate-y-0"
                            style={{
                                transitionDelay: open ? `${i * 40}ms` : "0ms",
                            }}
                        >
                            <a
                                href={`#${item.id}`}
                                onClick={() => setOpen(false)}
                                className="flex items-baseline gap-4 border-b border-line py-1.5"
                            >
                                <span
                                    className={cn(
                                        "text-label",
                                        active === item.id ? "text-accent" : "text-subtle"
                                    )}
                                >
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span
                                    className={cn(
                                        "text-[2.25rem] leading-[1.05] font-medium tracking-[-0.02em]",
                                        active === item.id ? "text-accent" : "text-text"
                                    )}
                                >
                                    {item.label}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
                <ul
                    aria-label="Social profiles"
                    className="grid translate-y-2 grid-cols-3 gap-2.5 pt-5 opacity-0 transition-[opacity,transform] duration-250 ease-out group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 motion-reduce:translate-y-0"
                    style={{ transitionDelay: open ? `${nav.length * 40}ms` : "0ms" }}
                >
                    {menuSocials.map((l) => (
                        <li key={l.name}>
                            <a
                                href={l.href}
                                {...(l.name === "Email"
                                    ? {}
                                    : { target: "_blank", rel: "noopener noreferrer me" })}
                                aria-label={
                                    l.name === "Email"
                                        ? `Email ${l.handle}`
                                        : `${l.name} (${l.handle})`
                                }
                                style={{
                                    ["--brand" as string]:
                                        brandColors[l.name] ?? "var(--color-text)",
                                }}
                                className="flex h-16 flex-col items-center justify-center gap-[7px] rounded-xl border border-line bg-surface text-body-s text-text transition-[border-color] duration-150 ease-out active:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]"
                            >
                                <span className="text-(--brand)">
                                    <BrandIcon
                                        name={l.name === "Email" ? "Gmail" : l.name}
                                        size={20}
                                    />
                                </span>
                                {l.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="mt-auto pt-8">
                    <ButtonLink href={profile.resume}>View résumé</ButtonLink>
                </div>
            </div>
        </>
    )
}
