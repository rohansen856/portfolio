"use client"

import { useEffect, useId, useState } from "react"
import Image from "next/image"

import {
    certifications,
    hackathons,
    leadership,
    openSource,
    type Achievement,
    type Certification,
} from "@/content/achievements"
import { cn } from "@/lib/utils"
import { LinkButton } from "@/components/ui/link-button"
import { Section } from "@/components/ui/section"
import { ArrowUpRight, Close, Plus } from "@/components/icons/ui"

function linkLabel(url: string) {
    if (url.includes("devpost")) return "Devpost"
    if (url.includes("sih.gov")) return "Results"
    if (url.includes("instagram")) return "Post"
    return "Certificate"
}

const groups = [
    {
        key: "hackathons",
        label: "Hackathons",
        heading: "Hackathons · 8 wins",
        items: hackathons,
        showDate: true,
    },
    {
        key: "open-source",
        label: "Open source",
        heading: "Open source",
        items: openSource,
        showDate: false,
    },
    {
        key: "leadership",
        label: "Leadership",
        heading: "Leadership",
        items: leadership,
        showDate: true,
    },
] as const

/** Height-auto disclosure via grid rows (the sanctioned accordion exception), 250ms ease-in-out. */
type OpenState = boolean | "md"

function Expand({
    open,
    children,
    id,
}: {
    open: OpenState
    children: React.ReactNode
    id: string
}) {
    return (
        <div
            id={id}
            inert={open === false}
            className={cn(
                "grid transition-[grid-template-rows,opacity] duration-250 ease-in-out motion-reduce:transition-none",
                open === true && "grid-rows-[1fr] opacity-100",
                open === false && "grid-rows-[0fr] opacity-0",
                open === "md" && "hidden grid-rows-[1fr] md:grid"
            )}
        >
            <div className="overflow-hidden">{children}</div>
        </div>
    )
}

function AchievementRow({
    a,
    showDate,
    open,
    onToggle,
}: {
    a: Achievement
    showDate: boolean
    open: OpenState
    onToggle: () => void
}) {
    const panelId = useId()
    const meta = showDate ? `${a.org} · ${a.date}` : a.org
    const expandable = Boolean(a.description)
    return (
        <li className="border-b border-line">
            <div
                className={cn(
                    "flex items-center gap-3.5 py-3.5 transition-colors duration-150",
                    open === true && "bg-surface",
                    open === "md" && "md:bg-surface"
                )}
            >
                <button
                    type="button"
                    onClick={onToggle}
                    disabled={!expandable}
                    aria-expanded={expandable ? open === true : undefined}
                    aria-controls={expandable ? panelId : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                >
                    <Image
                        src={a.image}
                        alt=""
                        width={36}
                        height={36}
                        className="size-9 shrink-0 rounded-lg border border-line bg-surface-2 object-cover"
                    />
                    <span className="flex min-w-0 flex-col gap-[3px]">
                        <span className="text-body-s text-text">{a.title}</span>
                        <span className="text-label text-muted">{meta}</span>
                    </span>
                </button>
                {a.url ? (
                    <a
                        href={a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${a.title} - ${linkLabel(a.url)} (opens in a new tab)`}
                        className="grid size-8 shrink-0 place-items-center text-subtle transition-colors hover:text-text"
                    >
                        <ArrowUpRight />
                    </a>
                ) : null}
            </div>
            {expandable ? (
                <Expand open={open} id={panelId}>
                    <div className="flex flex-col gap-3 border-l-2 border-accent bg-surface py-4 pr-4 pl-[18px]">
                        <p className="text-body-s text-muted">{a.description}</p>
                        {a.points?.length ? (
                            <ul className="flex flex-col gap-2">
                                {a.points.map((p) => (
                                    <li key={p} className="flex gap-2 text-mono-s text-text">
                                        <span aria-hidden className="text-accent">
                                            +
                                        </span>
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                        {a.url ? (
                            <div>
                                <LinkButton
                                    kind="website"
                                    href={a.url}
                                    label={linkLabel(a.url)}
                                    context={a.title}
                                />
                            </div>
                        ) : null}
                    </div>
                </Expand>
            ) : null}
        </li>
    )
}

function useColumns() {
    const [cols, setCols] = useState(3)
    useEffect(() => {
        const md = window.matchMedia("(min-width: 768px)")
        const lg = window.matchMedia("(min-width: 1024px)")
        const update = () => setCols(lg.matches ? 3 : md.matches ? 2 : 1)
        update()
        md.addEventListener("change", update)
        lg.addEventListener("change", update)
        return () => {
            md.removeEventListener("change", update)
            lg.removeEventListener("change", update)
        }
    }, [])
    return cols
}

function certMeta(c: Certification) {
    return [c.org, c.date].filter(Boolean).join(" · ")
}

function CertDetail({ c, onClose }: { c: Certification; onClose: () => void }) {
    return (
        <div
            id="cert-detail"
            role="region"
            aria-label={`${c.title} details`}
            className="col-span-full animate-enter"
        >
            <div className="flex flex-col gap-6 rounded-[14px] border border-accent bg-surface p-4 md:flex-row md:gap-8 md:p-6">
                <div className="relative aspect-[340/236] w-full shrink-0 animate-pop-in overflow-hidden rounded-[10px] bg-surface-2 md:w-[340px]">
                    <Image
                        src={c.image}
                        alt={`${c.title} certificate`}
                        fill
                        sizes="(min-width: 768px) 340px, 100vw"
                        className="object-cover"
                    />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-3.5">
                    <div className="flex items-start justify-between gap-4">
                        <p className="text-label text-accent">
                            Certification · {c.org} · {c.code} · {c.date}
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close details"
                            className="grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-text transition-colors hover:border-muted"
                        >
                            <Close size={12} />
                        </button>
                    </div>
                    <h4 className="text-h3 text-text">{c.title}</h4>
                    <p className="text-body-m text-muted">{c.description}</p>
                    {c.points?.length ? (
                        <ul className="flex flex-col gap-1.5">
                            {c.points.map((p) => (
                                <li key={p} className="flex gap-2 text-mono-s text-text">
                                    <span aria-hidden className="text-accent">
                                        +
                                    </span>
                                    {p}
                                </li>
                            ))}
                        </ul>
                    ) : null}
                    <p className="text-label text-subtle">{c.tags.join(" · ")}</p>
                    <div>
                        <LinkButton
                            kind="website"
                            href={c.url ?? c.image}
                            label="View credential"
                            context={c.title}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

function Certifications() {
    const cols = useColumns()
    // undefined = untouched: Kubernetes is shown expanded on desktop only.
    const [touched, setTouched] = useState(false)
    const [picked, setPicked] = useState<number | null>(null)
    const open = touched ? picked : 1
    const isDefault = !touched
    const setOpen = (v: number | null) => {
        setTouched(true)
        setPicked(v)
    }
    const [all, setAll] = useState(false)

    useEffect(() => {
        if (open === null) return
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [open])

    const visible = certifications
    const rowEnd =
        open === null ? -1 : Math.min(Math.ceil((open + 1) / cols) * cols - 1, visible.length - 1)

    return (
        <div className="flex flex-col gap-4" data-reveal>
            <div className="flex items-center justify-between">
                <h3 className="text-label text-accent">Certifications · {certifications.length}</h3>
                <p className="hidden text-label text-subtle md:block">
                    Tap a credential for details
                </p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                {visible.map((c, i) => {
                    const isOpen = open === i
                    return (
                        <button
                            key={c.title}
                            type="button"
                            onClick={() => setOpen(isOpen ? null : i)}
                            aria-expanded={isOpen && !isDefault}
                            aria-controls={isOpen ? "cert-detail" : undefined}
                            style={{ order: i * 2 }}
                            className={cn(
                                "group flex items-center gap-3.5 rounded-xl border bg-surface p-3.5 text-left transition-[border-color] duration-150 ease-out",
                                isOpen && !isDefault && "border-accent",
                                isOpen && isDefault && "border-line md:border-accent",
                                !isOpen && "border-line hover:border-line-strong",
                                i >= 3 && !all && "hidden md:flex"
                            )}
                        >
                            <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-md border border-line">
                                <Image
                                    src={c.image}
                                    alt=""
                                    fill
                                    sizes="64px"
                                    className="object-cover"
                                />
                            </span>
                            <span className="flex min-w-0 flex-1 flex-col gap-1">
                                <span className="text-body-s text-text">{c.title}</span>
                                <span className="text-label text-muted">{certMeta(c)}</span>
                            </span>
                            <span
                                className={cn(
                                    "grid size-7 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,transform] duration-250 ease-out",
                                    isOpen &&
                                        !isDefault &&
                                        "rotate-45 border-accent bg-accent text-accent-ink",
                                    isOpen &&
                                        isDefault &&
                                        "border-line-strong text-text md:rotate-45 md:border-accent md:bg-accent md:text-accent-ink",
                                    !isOpen && "border-line-strong text-text"
                                )}
                                aria-hidden
                            >
                                <Plus size={12} />
                            </span>
                        </button>
                    )
                })}
                {open !== null && visible[open] ? (
                    <div
                        key={`detail-${open}`}
                        className={cn("col-span-full", isDefault && "hidden md:block")}
                        style={{ order: rowEnd * 2 + 1 }}
                    >
                        <CertDetail c={visible[open]} onClose={() => setOpen(null)} />
                    </div>
                ) : null}
            </div>
            {!all ? (
                <button
                    type="button"
                    onClick={() => setAll(true)}
                    className="self-start text-label text-muted md:hidden"
                >
                    + {certifications.length - 3} more · tap to expand
                </button>
            ) : null}
        </div>
    )
}

export function Achievements() {
    // undefined = untouched: the first hackathon is shown expanded on desktop only.
    const [open, setOpen] = useState<string | null | undefined>(undefined)
    const [tab, setTab] = useState<(typeof groups)[number]["key"]>("hackathons")

    return (
        <Section
            id="achievements"
            index="04 / Recognition"
            title="Wins & credentials."
            aside="Hackathons, open source programmes and community roles."
        >
            {/* Mobile tabs */}
            <div
                role="tablist"
                aria-label="Recognition categories"
                className="flex gap-[18px] md:hidden"
            >
                {groups.map((g) => (
                    <button
                        key={g.key}
                        role="tab"
                        type="button"
                        aria-selected={tab === g.key}
                        aria-controls={`col-${g.key}`}
                        onClick={() => setTab(g.key)}
                        className={cn(
                            "flex flex-col gap-1.5 text-label",
                            tab === g.key ? "text-text" : "text-muted"
                        )}
                    >
                        {g.label}
                        <span
                            className={cn(
                                "h-0.5 w-6 bg-accent transition-opacity duration-150",
                                tab === g.key ? "opacity-100" : "opacity-0"
                            )}
                        />
                    </button>
                ))}
            </div>

            <div className="grid gap-10 md:grid-cols-3">
                {groups.map((g) => (
                    <div
                        key={g.key}
                        id={`col-${g.key}`}
                        data-reveal
                        className={cn("flex-col gap-3", tab === g.key ? "flex" : "hidden md:flex")}
                    >
                        <h3 className="hidden text-label text-accent md:block">{g.heading}</h3>
                        <ul className="border-t border-line">
                            {g.items.map((a, i) => {
                                const key = `${g.key}-${i}`
                                return (
                                    <AchievementRow
                                        key={key}
                                        a={a}
                                        showDate={g.showDate}
                                        open={
                                            open === undefined && key === "hackathons-0"
                                                ? "md"
                                                : open === key
                                        }
                                        onToggle={() =>
                                            setOpen(
                                                open === key ||
                                                    (open === undefined && key === "hackathons-0")
                                                    ? null
                                                    : key
                                            )
                                        }
                                    />
                                )
                            })}
                        </ul>
                    </div>
                ))}
            </div>

            <Certifications />
        </Section>
    )
}
