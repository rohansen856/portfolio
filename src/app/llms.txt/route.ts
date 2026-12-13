import { certifications, hackathons, leadership, openSource } from "@/content/achievements"
import { apps } from "@/content/apps"
import { experience } from "@/content/experience"
import { links } from "@/content/links"
import { profile } from "@/content/profile"
import { projects } from "@/content/projects"
import { skills } from "@/content/skills"
import { site } from "@/lib/seo"
import { formatRange } from "@/lib/utils"

export const dynamic = "force-static"

/** llms.txt (https://llmstxt.org) generated from the same content as the page. */
export function GET() {
    const lines = [
        `# ${profile.name}`,
        "",
        `> ${site.description}`,
        "",
        `${profile.name} (${profile.alternateName}) is based in ${profile.location}. Currently ${profile.currently.role} at ${profile.currently.org}. Studying at ${profile.education.name}.`,
        "",
        "## Links",
        `- [Website](${site.url})`,
        `- [Email](mailto:${profile.email})`,
        `- [Résumé](${profile.resume})`,
        ...links.map((l) => `- [${l.name}](${l.href})`),
        "",
        "## Experience",
        ...experience.map(
            (e) =>
                `- ${e.role}, ${e.org} (${formatRange(e.start, e.end).toLowerCase()}): ${e.points.join(" ")}`
        ),
        "",
        "## Invite-only apps (Google Play)",
        ...apps.map(
            (a) =>
                `- ${a.name} (${a.packageId}): ${a.summary} Request an invite at ${profile.email}.`
        ),
        "",
        "## Featured projects",
        ...projects
            .filter((p) => p.featured)
            .map(
                (p) =>
                    `- [${p.name}](${p.website ?? p.github ?? site.url}): ${p.summary} Stack: ${p.stack.join(", ")}.`
            ),
        "",
        "## Other projects",
        ...projects
            .filter((p) => !p.featured)
            .map((p) => `- ${p.name}${p.github ? ` (${p.github})` : ""}: ${p.summary}`),
        "",
        "## Recognition",
        ...[...hackathons, ...openSource, ...leadership].map(
            (a) => `- ${a.title} - ${a.org}, ${a.date}`
        ),
        "",
        "## Certifications",
        ...certifications.map((c) => `- ${c.title}${c.org ? ` - ${c.org}` : ""}, ${c.date}`),
        "",
        "## Skills",
        ...skills.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
        "",
    ]
    return new Response(lines.join("\n"), {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
}
