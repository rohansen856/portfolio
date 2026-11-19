export type Experience = {
    org: string
    role: string
    start: string // YYYY-MM
    end: string | null // null = present
    logo: string
    url?: string
    points: string[]
    tags: string[]
}

export const experience: Experience[] = [
    {
        org: "Pokus",
        role: "Software Engineer Intern",
        start: "2026-04",
        end: null,
        logo: "/experience/pokus.png",
        points: [
            "Core engineering across the Flutter app, backend and system architecture.",
            "Built the CMS platform and designed its database schema for scale.",
        ],
        tags: ["Flutter", "Backend"],
    },
    {
        org: "European Summer of Code",
        role: "Open Source Mentee",
        start: "2025-12",
        end: "2026-03",
        logo: "/experience/esoc.png",
        url: "https://github.com/openml",
        points: [
            "AI/ML libraries for AIonDemand and OpenML: time-series models, model indexing, backend fixes.",
        ],
        tags: ["Python", "ML tooling"],
    },
    {
        org: "Cero Hero",
        role: "Backend Intern",
        start: "2025-07",
        end: "2025-10",
        logo: "/experience/cerohero.png",
        points: [
            "Go APIs for user management, product catalog and processing at a Finnish sustainability startup.",
        ],
        tags: ["Go", "REST"],
    },
    {
        org: "Open Mainframe Project",
        role: "LFX Mentee",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/lfx.png",
        url: "https://github.com/openmainframeproject",
        points: ["Zowe Zebra - performance monitoring for z/OS systems."],
        tags: ["z/OS", "Observability"],
    },
    {
        org: "Summer of Bitcoin · Braidpool",
        role: "Open Source Developer",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/sob.png",
        url: "https://github.com/braidpool",
        points: ["AI-assisted coding and fill-in-the-middle tool specialised for Bitcoin work."],
        tags: ["Bitcoin", "LLMs"],
    },
    {
        org: "C4GT DMP",
        role: "Developer Mentee",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/c4gt.png",
        points: [
            "Open digital public infrastructure with government partners (SocialCalc / EtherCalc).",
        ],
        tags: ["DPG", "Open source"],
    },
    {
        org: "BetterMindLabs",
        role: "Software Development Intern",
        start: "2024-06",
        end: "2024-10",
        logo: "/experience/bml.png",
        points: ["Maintained two marketing codebases; rebuilt Wix pages in React for performance."],
        tags: ["React", "Web perf"],
    },
]
