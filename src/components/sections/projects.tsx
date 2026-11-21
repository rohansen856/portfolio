import { featuredProjects, indexProjects } from "@/content/projects"
import { Section } from "@/components/ui/section"
import { DotGrid } from "@/components/art/motifs"
import { FeaturedGrid } from "@/components/featured-grid"
import { ProjectCard } from "@/components/project-card"
import { ProjectIndex } from "@/components/project-index"

export function Projects() {
    return (
        <Section
            id="projects"
            index="03 / Projects"
            title="Selected work."
            aside="Six I'd walk you through first - then the full index, filterable by area."
            decoration={
                <DotGrid
                    id="dots-projects"
                    className="absolute top-10 right-0 hidden h-[240px] w-[480px] opacity-80 md:block"
                />
            }
        >
            <FeaturedGrid>
                {featuredProjects.map((p, i) => (
                    <ProjectCard key={p.name} project={p} index={i} />
                ))}
            </FeaturedGrid>
            <ProjectIndex projects={indexProjects} />
        </Section>
    )
}
