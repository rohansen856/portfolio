import { skills } from "@/content/skills"
import { SkillChip } from "@/components/ui/chip"
import { Section } from "@/components/ui/section"

export function Skills() {
    return (
        <Section
            id="skills"
            index="05 / Stack"
            title="Tools I reach for."
            aside="The short list - what I'd pick on day one of a new system."
        >
            <div className="grid gap-6 md:grid-cols-2">
                {skills.map((g) => (
                    <div
                        key={g.group}
                        data-reveal
                        className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:p-6"
                    >
                        <div className="flex justify-between">
                            <h3 className="text-label text-muted">{g.group}</h3>
                            <span className="text-label text-subtle">
                                {String(g.items.length).padStart(2, "0")}
                            </span>
                        </div>
                        <ul className="flex flex-wrap gap-2" aria-label={g.group}>
                            {g.items.map((s) => (
                                <SkillChip key={s} name={s} />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    )
}
