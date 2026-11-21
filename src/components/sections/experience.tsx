"use client"

import { useState } from "react"
import Image from "next/image"

import { experience } from "@/content/experience"
import { cn, formatRange } from "@/lib/utils"
import { Chip } from "@/components/ui/chip"
import { Section } from "@/components/ui/section"
import { Chevron } from "@/components/icons/ui"

const MOBILE_VISIBLE = 4

export function Experience() {
    const [open, setOpen] = useState(0)
    const [showAll, setShowAll] = useState(false)

    return (
        <Section
            id="experience"
            index="02 / Experience"
            title="Where I've worked."
            aside="Industry internships and four competitive open source fellowships, most recent first."
        >
            <ol className="flex flex-col">
                {experience.map((e, i) => {
                    const isOpen = open === i
                    const range = formatRange(e.start, e.end)
                    return (
                        <li
                            key={e.org + e.start}
                            data-reveal
                            className={cn(
                                "border-t border-line py-[18px] md:flex md:gap-8 md:py-7",
                                i >= MOBILE_VISIBLE && !showAll && "hidden md:flex"
                            )}
                        >
                            <p className="hidden w-[200px] shrink-0 pt-1.5 text-label text-muted md:block">
                                {range}
                            </p>

                            {/* Mobile header doubles as the toggle */}
                            <button
                                type="button"
                                onClick={() => setOpen(isOpen ? -1 : i)}
                                aria-expanded={isOpen}
                                aria-controls={`exp-${i}`}
                                className="flex w-full items-center gap-3 text-left md:hidden"
                            >
                                <Image
                                    src={e.logo}
                                    alt=""
                                    width={36}
                                    height={36}
                                    className="size-9 shrink-0 rounded-lg border border-line object-cover"
                                />
                                <span className="flex flex-1 flex-col gap-[3px]">
                                    <span className="text-body-m text-text">{e.role}</span>
                                    <span className="text-label text-muted">
                                        {e.org.split(" · ")[0]} · {range}
                                    </span>
                                </span>
                                <Chevron
                                    className={cn(
                                        "text-muted transition-transform duration-250 ease-in-out",
                                        isOpen && "rotate-180"
                                    )}
                                />
                            </button>

                            <Image
                                src={e.logo}
                                alt=""
                                width={44}
                                height={44}
                                className="hidden size-11 shrink-0 rounded-[10px] border border-line bg-surface-2 object-cover md:block"
                            />

                            <div className="min-w-0 flex-1 md:flex md:flex-col md:gap-2.5">
                                <h3 className="hidden items-baseline gap-2.5 md:flex">
                                    <span className="text-h3 text-text">{e.role}</span>
                                    <span className="text-h3 text-muted">@ {e.org}</span>
                                </h3>
                                <div
                                    id={`exp-${i}`}
                                    className={cn(
                                        "grid transition-[grid-template-rows] duration-250 ease-in-out md:grid-rows-[1fr]",
                                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                    )}
                                >
                                    <div className="overflow-hidden">
                                        <ul className="pt-2.5 text-body-s text-muted md:pt-0 md:text-body-m">
                                            {e.points.map((p) => (
                                                <li key={p} className="inline md:block">
                                                    {p}{" "}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <ul
                                className="hidden shrink-0 gap-1.5 self-start md:flex"
                                aria-label="Tags"
                            >
                                {e.tags.map((t) => (
                                    <li key={t}>
                                        <Chip>{t}</Chip>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    )
                })}
            </ol>
            {!showAll && experience.length > MOBILE_VISIBLE ? (
                <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="-mt-3 self-start text-label text-muted md:hidden"
                >
                    + {experience.length - MOBILE_VISIBLE} more roles
                </button>
            ) : null}
        </Section>
    )
}
