import type { Project } from "@/content/projects"
import { displayUrl } from "@/lib/utils"
import { LinkButton } from "@/components/ui/link-button"
import { Sticker } from "@/components/ui/sticker"
import { DotGrid } from "@/components/art/motifs"
import { projectArt } from "@/components/art/project-art"

/** Figma: ProjectCard (v2). */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
    const Art = projectArt[project.name]
    const num = String(index + 1).padStart(2, "0")
    const category = project.label ?? project.category

    return (
        <article className="group/card flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color] duration-150 ease-out focus-within:border-accent hover:border-accent">
            <div
                className="relative h-[150px] overflow-hidden bg-surface-2 md:h-[208px]"
                aria-hidden
            >
                <DotGrid
                    id={`dots-${num}`}
                    className="absolute -top-4 -left-6 h-[260px] w-[520px] opacity-70"
                />
                <span
                    className="absolute top-3.5 left-[22px] font-mono text-[56px] leading-none font-medium text-transparent"
                    style={{ WebkitTextStroke: "1px var(--color-line-strong)" }}
                >
                    {num}
                </span>
                {Art ? (
                    <div className="absolute -top-1 right-2 scale-90 transition-transform duration-250 ease-out group-hover/card:-translate-y-0.5 md:top-9 md:right-[42px] md:scale-100">
                        <Art />
                    </div>
                ) : null}
                {project.sticker ? (
                    <div className="absolute bottom-4 left-5 md:bottom-6 md:left-6">
                        <Sticker>{project.sticker}</Sticker>
                    </div>
                ) : null}
            </div>

            <div className="flex flex-1 flex-col gap-3 border-t border-line px-6 pt-[22px] pb-[22px]">
                <p className="text-label text-accent">{category}</p>
                <h3 className="text-h3 text-text">{project.name}</h3>
                <p className="text-body-s text-muted">{project.summary}</p>
                {project.highlights ? (
                    <ul className="flex flex-col gap-1.5">
                        {project.highlights.map((h) => (
                            <li key={h} className="flex gap-2 text-mono-s text-text">
                                <span aria-hidden className="text-accent">
                                    +
                                </span>
                                {h}
                            </li>
                        ))}
                    </ul>
                ) : null}
                <p className="text-mono-s text-subtle">{project.stack.join(" · ")}</p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-line px-6 py-3.5">
                {project.website ? (
                    <LinkButton
                        kind="website"
                        href={project.website}
                        context={project.name}
                        label={project.private ? displayUrl(project.website) : "Live demo"}
                    />
                ) : null}
                {project.package ? (
                    <LinkButton kind="package" href={project.package} context={project.name} />
                ) : null}
                {project.github ? (
                    <LinkButton kind="github" href={project.github} context={project.name} />
                ) : null}
                {project.docs ? (
                    <LinkButton kind="docs" href={project.docs} context={project.name} />
                ) : null}
                {project.private ? <LinkButton kind="private" /> : null}
            </div>
        </article>
    )
}
