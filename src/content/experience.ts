export type Experience = {
    org: string
    role: string
    start: string // YYYY-MM
    end: string | null // null = present
    logo?: string
    url?: string
    points: string[]
    tags?: string[]
}

export const experience: Experience[] = [
    {
        org: "Pokus",
        role: "Software Engineer Intern",
        start: "2026-04",
        end: null,
        logo: "/experience/pokus.png",
        points: [
            "Core engineering team across the Flutter app, backend and overall system architecture.",
            "Built the CMS platform and designed its database schema for scale.",
            "Improved app performance and shipped UI/UX improvements across the product.",
        ],
        tags: ["Flutter", "Backend", "System design"],
    },
    {
        org: "European Summer of Code",
        role: "Open Source Mentee · OpenML & AIonDemand",
        start: "2025-12",
        end: "2026-03",
        logo: "/experience/esoc.png",
        url: "https://github.com/openml",
        points: [
            "Worked on AI/ML libraries under the AI-for-Europe initiative across AIonDemand and OpenML.",
            "Collaborated with core developers on time-series models and model indexing.",
            "Delivered backend fixes and library-wide improvements across the OpenML ecosystem.",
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
            "Backend for a sustainability-focused Finnish startup.",
            "Built Go APIs for user management, product catalog and processing services.",
        ],
        tags: ["Go", "REST"],
    },
    {
        org: "Linux Foundation Mentorship",
        role: "Mentee · Open Mainframe Project",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/lfx.png",
        url: "https://github.com/openmainframeproject",
        points: [
            "Contributed to Zowe Zebra - performance monitoring for z/OS systems.",
        ],
        tags: ["z/OS", "Observability"],
    },
    {
        org: "Summer of Bitcoin",
        role: "Open Source Developer · Braidpool",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/sob.png",
        url: "https://github.com/braidpool",
        points: [
            "Built an AI-assisted coding and fill-in-the-middle tool specialised for Bitcoin and blockchain work.",
        ],
        tags: ["Bitcoin", "LLMs"],
    },
    {
        org: "Code for GovTech (C4GT DMP)",
        role: "Developer Mentee",
        start: "2025-05",
        end: "2025-08",
        logo: "/experience/c4gt.png",
        points: [
            "Contributed to open digital public infrastructure with government partners (SocialCalc / EtherCalc).",
            "Worked toward Digital Public Goods–aligned solutions for public benefit.",
        ],
        tags: ["DPG", "Open source"],
    },
    {
        org: "BetterMindLabs",
        role: "Software Development Intern",
        start: "2024-06",
        end: "2024-10",
        logo: "/experience/bml.png",
        points: [
            "Maintained two primary marketing codebases with two senior developers.",
            "Rebuilt Wix Studio pages in React for better performance metrics.",
        ],
        tags: ["React", "Web perf"],
    },
]
