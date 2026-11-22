import { certifications, hackathons, openSource } from "@/content/achievements"
import { experience } from "@/content/experience"
import { links } from "@/content/links"
import { profile } from "@/content/profile"
import { projects } from "@/content/projects"

export const site = {
    url: profile.url,
    title: `${profile.name} - ${profile.role}`,
    description:
        "Rohan Sen is a backend and open source engineer building fast, reliable systems in Rust, Go and TypeScript - distributed systems, cloud, DevOps and blockchain. ESoC, LFX, Summer of Bitcoin and C4GT mentee; 8× hackathon winner.",
}

/** schema.org graph for the home page: ProfilePage + Person + WebSite + projects. */
export function jsonLd() {
    const personId = `${site.url}/#person`
    const current = experience.find((e) => e.end === null)
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "ProfilePage",
                "@id": `${site.url}/#profile`,
                url: site.url,
                name: site.title,
                description: site.description,
                inLanguage: "en",
                mainEntity: { "@id": personId },
                dateModified: new Date().toISOString().slice(0, 10),
            },
            {
                "@type": "Person",
                "@id": personId,
                name: profile.name,
                alternateName: [profile.alternateName, profile.handle],
                url: site.url,
                image: `${site.url}${profile.portrait}`,
                email: `mailto:${profile.email}`,
                jobTitle: profile.role,
                description: profile.summary,
                address: {
                    "@type": "PostalAddress",
                    addressLocality: "Kolkata",
                    addressRegion: "West Bengal",
                    addressCountry: "IN",
                },
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: profile.education.name,
                    url: profile.education.url,
                },
                worksFor: current ? { "@type": "Organization", name: current.org } : undefined,
                knowsAbout: [...profile.knowsAbout],
                award: [...hackathons, ...openSource].map((a) => a.title),
                hasCredential: certifications.map((c) => ({
                    "@type": "EducationalOccupationalCredential",
                    name: c.title,
                    credentialCategory: "certificate",
                    ...(c.org ? { recognizedBy: { "@type": "Organization", name: c.org } } : {}),
                })),
                sameAs: links.map((l) => l.href),
            },
            {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                url: site.url,
                name: profile.name,
                author: { "@id": personId },
                inLanguage: "en",
            },
            {
                "@type": "ItemList",
                name: "Projects by Rohan Sen",
                itemListElement: projects.map((p, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                        "@type": "SoftwareSourceCode",
                        name: p.name,
                        description: p.summary,
                        programmingLanguage: p.stack,
                        author: { "@id": personId },
                        ...(p.github ? { codeRepository: p.github } : {}),
                        ...(p.website ? { url: p.website } : {}),
                    },
                })),
            },
        ],
    }
}
