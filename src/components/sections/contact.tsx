import { links } from "@/content/links"
import { profile } from "@/content/profile"
import { Orbit, Sun } from "@/components/art/motifs"
import { CopyEmail } from "@/components/copy-email"

type Row = { name: string; handle: string; href: string }

function LinkColumn({
    title,
    rows,
    className,
}: {
    title: string
    rows: Row[]
    className?: string
}) {
    return (
        <div className={className}>
            <h3 className="mb-3 hidden text-label text-muted md:block">{title}</h3>
            <ul className="border-t border-line">
                {rows.map((r) => (
                    <li key={r.name}>
                        <a
                            href={r.href}
                            target="_blank"
                            rel="noopener noreferrer me"
                            className="group flex items-center justify-between gap-4 border-b border-line py-3.5"
                        >
                            <span className="text-body-m text-text transition-colors duration-150 group-hover:text-accent">
                                {r.name}
                            </span>
                            <span className="truncate text-mono-s text-muted">{r.handle} ↗</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export function Contact() {
    const social = links.filter((l) => l.kind === "social")
    const coding = links.filter((l) => l.kind === "coding")
    const other: Row[] = [
        { name: "Résumé", handle: "PDF · Google Drive", href: profile.resume },
        {
            name: "Source",
            handle: "github.com/rohansen856/portfolio",
            href: "https://github.com/rohansen856/portfolio",
        },
    ]
    const mobileRows = [...social.slice(0, 2), coding[0]]

    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="relative overflow-hidden border-t border-line px-5 pt-[88px] pb-[72px] md:px-12 md:pt-[140px] md:pb-24"
        >
            <Orbit className="absolute hidden md:-top-[320px] md:-right-[260px] md:block md:w-[760px]" />
            <Sun className="absolute -top-[70px] -right-[100px] size-[220px] md:-top-[150px] md:-right-[90px] md:size-[420px]" />
            <div className="relative mx-auto flex max-w-[1344px] flex-col gap-7 md:gap-14">
                <p className="text-label text-accent" data-reveal>
                    06 / Contact
                </p>
                <h2
                    id="contact-title"
                    data-reveal
                    className="text-[3rem] leading-none font-semibold tracking-[-0.03em] md:text-[6rem]"
                >
                    Let&apos;s build <br className="md:hidden" />
                    something <br />
                    that stays up.
                </h2>
                <div className="flex flex-wrap items-center gap-5" data-reveal>
                    <a
                        href={`mailto:${profile.email}`}
                        className="hidden text-[2.5rem] leading-tight font-medium tracking-[-0.02em] text-text transition-colors duration-150 hover:text-accent md:inline"
                    >
                        {profile.email}
                    </a>
                    <a
                        href={`mailto:${profile.email}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-[18px] py-3 text-body-s md:hidden"
                    >
                        {profile.email} ↗
                    </a>
                    <span className="hidden md:inline-flex">
                        <CopyEmail email={profile.email} />
                    </span>
                </div>
                <div className="hidden gap-10 md:grid md:grid-cols-3" data-reveal>
                    <LinkColumn title="Elsewhere" rows={social} />
                    <LinkColumn title="Coding profiles" rows={coding} />
                    <LinkColumn title="Else" rows={other} />
                </div>
                <LinkColumn title="Elsewhere" rows={mobileRows} className="md:hidden" />
            </div>
        </section>
    )
}
