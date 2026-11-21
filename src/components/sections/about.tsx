import { profile } from "@/content/profile"
import { SectionHeader } from "@/components/ui/section"
import { Contours } from "@/components/art/motifs"
import { VoiceoverCard } from "@/components/voiceover-card"

export function About() {
    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className="relative overflow-hidden border-t border-line px-5 py-[72px] md:border-t-0 md:px-[104px] md:pt-[140px] md:pb-[120px]"
        >
            <Contours className="absolute right-0 bottom-0 hidden w-[640px] translate-x-[80px] translate-y-[60px] md:block" />
            <div className="relative mx-auto flex max-w-[1232px] flex-col gap-7 md:flex-row md:gap-16">
                <div className="flex flex-1 flex-col gap-7">
                    <SectionHeader
                        index="01 / About"
                        title="Systems, end to end."
                        id="about-title"
                    />
                    {profile.about.map((p, i) => (
                        <p
                            key={i}
                            data-reveal
                            className={
                                i === 0
                                    ? "text-body-m text-muted md:text-body-l"
                                    : "hidden text-body-l text-muted md:block"
                            }
                        >
                            {p}
                        </p>
                    ))}
                </div>
                <div data-reveal className="md:pt-0">
                    <VoiceoverCard />
                </div>
            </div>
        </section>
    )
}
