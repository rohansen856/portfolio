import Image from "next/image"

import { links } from "@/content/links"
import { profile } from "@/content/profile"
import { ButtonLink } from "@/components/ui/button"
import { Orbit, Sun } from "@/components/art/motifs"
import { CountUp } from "@/components/count-up"
import { VisitStat } from "@/components/visit-stat"

import portrait from "../../../public/portraits/profile-2026.png"

const heroSocials = ["GitHub", "LinkedIn", "X", "LeetCode"]

function NowBar({ compact = false }: { compact?: boolean }) {
    return (
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-line bg-bg/72 px-6 py-4 backdrop-blur-[16px]">
            <div className="flex items-center gap-3">
                <span className="relative grid size-3.5 place-items-center" aria-hidden>
                    <span className="absolute inset-0 animate-pulse-halo rounded-full bg-ok" />
                    <span className="size-1.5 rounded-full bg-ok" />
                </span>
                <span className="text-label text-ok">Now</span>
                <span className="text-body-s text-text">
                    {profile.currently.role} at {profile.currently.org}
                </span>
            </div>
            {compact ? null : (
                <span className="hidden text-label text-subtle sm:inline">Since Apr 2026</span>
            )}
        </div>
    )
}

function Portrait({ mobile = false }: { mobile?: boolean }) {
    return (
        <>
            <Orbit
                className={
                    mobile
                        ? "orbit-parallax absolute top-[-60px] left-1/2 w-[420px] max-w-none -translate-x-1/2"
                        : "orbit-parallax absolute top-[-4px] left-1/2 w-[560px] max-w-none -translate-x-1/2"
                }
            />
            <Sun
                className={
                    mobile
                        ? "sun-parallax absolute top-[50px] left-1/2 size-[250px] -translate-x-1/2"
                        : "sun-parallax absolute top-24 left-1/2 size-[380px] -translate-x-1/2"
                }
            />
            <Image
                src={portrait}
                alt="Portrait of Rohan Sen"
                loading="eager"
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 768px) 425px, 275px"
                className={
                    mobile
                        ? "absolute bottom-0 left-1/2 h-[360px] w-auto max-w-none -translate-x-1/2"
                        : "absolute bottom-0 left-1/2 h-[556px] w-auto max-w-none -translate-x-1/2"
                }
            />
            <NowBar compact={mobile} />
        </>
    )
}

export function Hero() {
    const socials = links.filter((l) => heroSocials.includes(l.name))
    const [hackathons, fellowships, repos] = profile.stats

    const stats = [
        {
            node: <CountUp value={hackathons.value} suffix={hackathons.suffix} />,
            label: hackathons.label,
            live: false,
        },
        {
            node: <CountUp value={fellowships.value} suffix={fellowships.suffix} />,
            label: fellowships.label,
            live: false,
        },
        {
            node: <CountUp value={repos.value} suffix={repos.suffix} />,
            label: repos.label,
            live: false,
        },
        {
            node: <VisitStat />,
            label: "Visits · live",
            wide: "Portfolio visits · live",
            live: true,
        },
    ]

    return (
        <section id="top" aria-label="Introduction" className="md:px-12">
            {/* Main row */}
            <div className="flex flex-col md:mx-auto md:max-w-[1344px] md:flex-row md:border-x md:border-b md:border-line">
                <div className="flex flex-1 flex-col gap-[22px] px-5 pt-10 pb-8 md:gap-8 md:px-14 md:py-[72px]">
                    <p
                        className="hero-in flex flex-wrap items-center gap-x-2 gap-y-1 text-label md:gap-x-4"
                        style={{ ["--i" as string]: 0 }}
                    >
                        <span className="text-accent">{profile.role}</span>
                        <span className="text-subtle">/</span>
                        <span className="text-muted">
                            Kolkata<span className="hidden md:inline">, IN</span>
                        </span>
                    </p>
                    <h1
                        className="hero-in text-display-xl text-text"
                        style={{ ["--i" as string]: 1 }}
                    >
                        {profile.name}
                        <span className="inline-block origin-bottom-left animate-[dot-pop_250ms_var(--ease-out)_400ms_both] text-accent">
                            .
                        </span>
                    </h1>
                    <p
                        className="hero-in max-w-[620px] text-body-m text-muted md:text-body-l"
                        style={{ ["--i" as string]: 2 }}
                    >
                        {profile.headline}{" "}
                        <span className="hidden md:inline">{profile.credentials}</span>
                    </p>
                    <div
                        className="hero-in flex flex-wrap gap-2.5 md:gap-3"
                        style={{ ["--i" as string]: 3 }}
                    >
                        <ButtonLink href={profile.resume}>Résumé</ButtonLink>
                        <ButtonLink variant="ghost" href={`mailto:${profile.email}`}>
                            <span className="md:hidden">Email me</span>
                            <span className="hidden md:inline">{profile.email}</span>
                        </ButtonLink>
                    </div>
                    <ul
                        className="hero-in hidden flex-wrap gap-5 md:flex"
                        style={{ ["--i" as string]: 4 }}
                    >
                        {socials.map((s) => (
                            <li key={s.name}>
                                <a
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer me"
                                    className="text-label text-muted transition-colors duration-150 hover:text-text"
                                >
                                    {s.name} ↗
                                </a>
                            </li>
                        ))}
                    </ul>
                    {/* Mobile portrait card */}
                    <div
                        className="hero-in relative h-[380px] overflow-hidden rounded-2xl border border-line md:hidden"
                        style={{ ["--i" as string]: 4 }}
                    >
                        <Portrait mobile />
                    </div>
                </div>
                {/* Desktop portrait cell */}
                <div className="relative hidden min-h-[580px] w-[460px] shrink-0 overflow-hidden border-l border-line md:block">
                    <Portrait />
                </div>
            </div>

            {/* Stats */}
            <dl
                className="hero-in mx-5 mb-8 grid grid-cols-2 border border-line md:mx-auto md:mb-0 md:max-w-[1344px] md:grid-cols-4 md:border-t-0"
                style={{ ["--i" as string]: 5 }}
            >
                {stats.map((s, i) => (
                    <div
                        key={s.label}
                        className={[
                            "flex flex-col-reverse gap-2.5 px-4 py-[18px] md:px-8 md:py-8",
                            i % 2 === 1 ? "border-l border-line" : "",
                            i >= 2 ? "border-t border-line md:border-t-0" : "",
                            i === 2 ? "md:border-l" : "",
                        ].join(" ")}
                    >
                        <dt className={s.live ? "text-label text-ok" : "text-label text-muted"}>
                            {"wide" in s ? (
                                <>
                                    <span className="md:hidden">{s.label}</span>
                                    <span className="hidden md:inline">{s.wide}</span>
                                </>
                            ) : (
                                s.label
                            )}
                        </dt>
                        <dd className="text-stat text-text">{s.node}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}
