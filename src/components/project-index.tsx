"use client"

import { useMemo, useState } from "react"

import { projectCategories, type Project, type ProjectCategory } from "@/content/projects"
import { cn } from "@/lib/utils"
import { GitHub, Globe, Lock } from "@/components/icons/ui"

const INITIAL = 7
const short: Record<ProjectCategory, string> = {
    Backend: "Backend",
    "Cloud & Infra": "Infra",
    "AI / ML": "AI / ML",
    Apps: "Apps",
    Tools: "Tools",
    Web: "Web",
}

export function ProjectIndex({ projects }: { projects: Project[] }) {
    const [filter, setFilter] = useState<ProjectCategory | "All">("All")
    const [expanded, setExpanded] = useState(false)

    const filtered = useMemo(
        () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
        [filter, projects]
    )
    const visible = expanded || filter !== "All" ? filtered : filtered.slice(0, INITIAL)

    return (
        <div className="flex flex-col gap-5 pt-4 md:pt-12" data-reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="hidden text-label text-muted md:block">
                    Index · Latest {projects.length} projects
                </p>
                <div
                    role="toolbar"
                    aria-label="Filter projects"
                    className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0 md:pb-0"
                >
                    {(["All", ...projectCategories] as const).map((c) => (
                        <button
                            key={c}
                            type="button"
                            aria-pressed={filter === c}
                            onClick={() => setFilter(c)}
                            className={cn(
                                "shrink-0 rounded-full px-3 py-1.5 text-body-s whitespace-nowrap transition-colors duration-150 ease-out md:px-3.5 md:py-[7px]",
                                filter === c
                                    ? "bg-text text-accent-ink"
                                    : "border border-line text-muted hover:border-line-strong hover:text-text"
                            )}
                        >
                            <span className="md:hidden">{c === "All" ? "All" : short[c]}</span>
                            <span className="hidden md:inline">{c}</span>
                        </button>
                    ))}
                </div>
            </div>

            <ul className="border-t border-line" aria-live="polite">
                {visible.map((p, i) => (
                    <li
                        key={`${filter}-${p.name}`}
                        className="group/row animate-enter border-b border-line transition-colors duration-150 hover:bg-surface"
                        style={{ animationDelay: `${Math.min(i, 8) * 30}ms` }}
                    >
                        <div className="flex items-center gap-3 py-3.5 md:gap-6 md:px-2 md:py-[18px]">
                            <div className="min-w-0 flex-1 md:flex md:items-center md:gap-6">
                                <p className="text-body-m text-text transition-colors duration-150 group-hover/row:text-accent md:w-[240px] md:shrink-0">
                                    {p.name}
                                </p>
                                <p className="line-clamp-1 text-body-s text-muted md:line-clamp-none md:flex-1">
                                    {p.summary}
                                </p>
                            </div>
                            <p className="hidden w-[260px] shrink-0 text-mono-s text-subtle md:block">
                                {p.stack.slice(0, 3).join(" · ")}
                            </p>
                            <p className="w-auto shrink-0 text-label text-subtle md:w-[120px]">
                                {p.category}
                            </p>
                            <div className="hidden w-[44px] shrink-0 items-center justify-end gap-3 text-muted md:flex">
                                {p.website ? (
                                    <a
                                        href={p.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${p.name} website`}
                                        className="hover:text-text"
                                    >
                                        <Globe />
                                    </a>
                                ) : null}
                                {p.github ? (
                                    <a
                                        href={p.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${p.name} on GitHub`}
                                        className="hover:text-text"
                                    >
                                        <GitHub />
                                    </a>
                                ) : null}
                                {p.private && !p.github ? (
                                    <span title="Private repository" className="text-subtle">
                                        <Lock />
                                        <span className="sr-only">Private repository</span>
                                    </span>
                                ) : null}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            {!expanded && filter === "All" && filtered.length > INITIAL ? (
                <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="mx-auto flex items-center gap-2 py-2 text-label text-muted hover:text-text"
                >
                    Show all {filtered.length} ↓
                </button>
            ) : null}
        </div>
    )
}
