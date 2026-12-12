export type Achievement = {
    title: string
    org: string
    date: string
    image: string
    url?: string
    /** Shown when the row is expanded */
    description?: string
    points?: string[]
}

export type Certification = Achievement & {
    /** Course code printed on the certificate, e.g. LFS158 */
    code: string
    tags: string[]
}

export const hackathons: Achievement[] = [
    {
        title: "HackBit'26 - Gemini Track Winner",
        org: "MLH",
        date: "Feb 2026",
        image: "/achievements/hackbit.png",
        url: "https://devpost.com/software/codeaider",
        description:
            "Built CodeAider, an AI competitive-programming mentor that guides without revealing solutions, using Gemini 2.5 Flash.",
        points: [
            "MV3 extension reads LeetCode / Codeforces context",
            "Strict JSON schema: intuition, approach, complexity, bugs",
            "Solutions-tab lock + auto verdict detection",
        ],
    },
    {
        title: "Smart India Hackathon '25 - Finalist",
        org: "NTRO",
        date: "Nov 2025",
        image: "/achievements/SIH.png",
        url: "https://sih.gov.in/sih2025/screeningresult-batch1",
        description:
            "Shortlisted by the National Technical Research Organisation for an APT detection system built on the ELK Stack.",
        points: [
            "Detection rules across the APT lifecycle",
            "Credential dumping, lateral movement, PowerShell, egress",
            "Validated against public APT sample logs",
        ],
    },
    {
        title: "Innowave'25 - Winner",
        org: "IIT Roorkee",
        date: "Mar 2025",
        image: "/achievements/cognizance.png",
        description:
            "Won the Innowave business hackathon at Cognizance with an impact-driven product for a real market gap.",
        points: [
            "Led product design and the pitch",
            "Covered UX, tech architecture and business model",
        ],
    },
    {
        title: "Kshitij'25 - Dual Track Winner",
        org: "IIT Kharagpur",
        date: "Jan 2025",
        image: "/achievements/kshitij.png",
        description:
            "Won both the Zero Trust Architecture and East India Blockchain Summit tracks.",
        points: ["DApps with integrated zero-trust security", "Containerised CI/CD delivery"],
    },
    {
        title: "Pathway Blogathon - Top 5",
        org: "Steamlink",
        date: "Dec 2024",
        image: "/achievements/pathway.png",
        description: "Top 5 in a nationwide technical blogathon on ML and data systems.",
    },
    {
        title: "Techkriti'24 - Dual Track Winner",
        org: "IIT Kanpur",
        date: "Mar 2024",
        image: "/achievements/techkriti.jpg",
        description:
            "Top position in both the Web Development and Cybersecurity tracks of a 24-hour hackathon.",
        points: [
            "Full-stack app with security and compliance built in",
            "Performance and secure-coding focus",
        ],
    },
]

export const openSource: Achievement[] = [
    {
        title: "European Summer of Code '26",
        org: "OpenML · AIonDemand",
        date: "2025 - 2026",
        image: "/experience/esoc.png",
        description:
            "AI/ML libraries under the AI-for-Europe initiative, with the AIonDemand and OpenML core developers.",
        points: [
            "Time-series model and model indexing work",
            "Backend fixes across the OpenML ecosystem",
        ],
    },
    {
        title: "CCExtractor Contributor",
        org: "Taskwarrior Flutter · CCSync",
        date: "2024 - 2026",
        image: "/achievements/ccextractor.png",
        url: "https://github.com/CCExtractor/taskwarrior-flutter/pulls?q=is%3Apr+author%3Arohansen856+is%3Amerged",
        description:
            "16 merged pull requests across CCExtractor's Taskwarrior Flutter app and CCSync, from Nov 2024 to Feb 2026.",
        points: [
            "Unit tests across routes, models, tour and utils",
            "Permission request screen and loading states",
            "UI fixes: sidebar, swipeable tabs, navigation",
        ],
    },
    {
        title: "Summer of Bitcoin '25",
        org: "Braidpool",
        date: "2025",
        image: "/achievements/sob.png",
        url: "https://drive.google.com/file/d/1HTbYnxABCg3yzGmWDIRxXma6Zcl9WRbS/view",
        description: "AI-assisted tooling for Bitcoin developer workflows at Braidpool.",
        points: [
            "LLM code suggestions and issue triage",
            "Rust modules for AI-enhanced static analysis",
        ],
    },
    {
        title: "LFX Mentorship '25",
        org: "Open Mainframe Project",
        date: "2025",
        image: "/achievements/lfx.png",
        url: "https://drive.google.com/file/d/11i4PnTUlTfQTwl6RvNEyO40iqadD5cPb/view?usp=sharing",
        description: "Zowe Zebra CLI and Python automation for z/OS performance monitoring.",
        points: ["Zebra CLI features and test coverage", "Python automation for mainframe tasks"],
    },
    {
        title: "C4GT DMP '25",
        org: "Code for GovTech",
        date: "2025",
        image: "/achievements/c4gt.png",
        url: "https://dway.io/b/fb044eba-ce32-4557-854f-33a40b6501e8?pdf=1",
        description:
            "STRK Schedule - decentralised diabetes care on Starknet for public healthcare.",
        points: ["Voyager API contract verification", "NFT-based medical incident tracking"],
    },
    {
        title: "Meshery Contributor",
        org: "Meshery · Layer5 (CNCF)",
        date: "2025",
        image: "/achievements/meshery.png",
        url: "https://github.com/meshery/meshery/pulls?q=is%3Apr+author%3Arohansen856",
        description:
            "Contributions to the Meshery and Layer5 open source community, part of the CNCF ecosystem.",
    },
    {
        title: "BSoC'24 - 1st Place",
        org: "BitByte, IIITDMJ",
        date: "Aug 2024",
        image: "/achievements/BSOC.png",
        url: "https://www.instagram.com/p/C-LNHSNtbk3/",
        description:
            "Ranked first of 20+ participants in a three-month open source development challenge.",
    },
]

export const leadership: Achievement[] = [
    {
        title: "HackByte 4.0 - Organizer",
        org: "IIITDM Jabalpur",
        date: "Apr 2026",
        image: "/achievements/hackbyte.png",
        url: "https://hackbyte4.devfolio.co/",
        description:
            "Organizing team for HackByte 4.0, IIITDM Jabalpur's annual 36-hour MLH-member hackathon run by the programming club.",
    },
    {
        title: "Blockchain Lead",
        org: "BitByte",
        date: "2024 - now",
        image: "/achievements/bitbyte.png",
        description:
            "Leads blockchain at IIITDM Jabalpur's programming club: workshops, smart-contract projects and Web3 hackathon teams.",
    },
    {
        title: "Community Coordinator",
        org: "LF Decentralized Trust",
        date: "2025 - now",
        image: "/achievements/lfdt.png",
        description:
            "Regional outreach for the Linux Foundation's Decentralized Trust project - sessions on SSI and trust infrastructure.",
    },
]

export const certifications: Certification[] = [
    {
        title: "Linux Kernel Development",
        code: "LFD103",
        org: "Linux Foundation",
        date: "Apr 2025",
        image: "/achievements/kernel.png",
        description:
            "A Beginner's Guide to Linux Kernel Development, followed by contributions to the mainline kernel.",
        points: [
            "Memory management, I/O and scheduling subsystems",
            "Patches with proper formatting and review flow",
            "Worked with maintainers on upstream workflows",
        ],
        tags: ["Linux kernel", "C", "Operating systems"],
    },
    {
        title: "Introduction to Kubernetes",
        code: "LFS158",
        org: "Linux Foundation",
        date: "May 2025",
        image: "/achievements/kubernetes-intro.png",
        description:
            "Kubernetes fundamentals through advanced orchestration: control plane, scheduling, networking, storage and security policies.",
        points: [
            "Control plane and worker node architecture",
            "Deployment strategies, scaling and self-healing pods",
            "Networking, storage and security policies for clusters",
        ],
        tags: ["Kubernetes", "Container orchestration", "Cloud native", "DevOps"],
    },
    {
        title: "Developing Secure Software",
        code: "LFD121",
        org: "OpenSSF",
        date: "May 2025",
        image: "/achievements/oss-software-security.png",
        description: "Linux Foundation / OpenSSF course on secure software development.",
        points: [
            "Supply-chain threats and mitigations",
            "Secure development lifecycle in open source",
            "Vulnerability disclosure and SBOMs",
        ],
        tags: ["Software security", "SDLC", "Vulnerability management"],
    },
    {
        title: "Automating Supply Chain Security",
        code: "LFEL1007",
        org: "Linux Foundation",
        date: "May 2025",
        image: "/achievements/oss-supply-chain-security.png",
        description:
            "SBOMs and signatures: assessing and hardening the software supply chain in open source projects.",
        points: [
            "Dependency risk analysis",
            "SCA tooling for vulnerable packages",
            "Signed commits and reproducible builds",
        ],
        tags: ["Supply chain", "SBOM", "Signing"],
    },
    {
        title: "Security for Software Dev Managers",
        code: "LFD125",
        org: "OpenSSF",
        date: "May 2025",
        image: "/achievements/oss-security-management.png",
        description:
            "Linux Foundation / OpenSSF training on secure project management and vulnerability disclosure.",
        points: [
            "Security protocols for maintainers",
            "Legal and ethical aspects of disclosure",
            "Secure issue tracking",
        ],
        tags: ["Security management", "Governance", "Disclosure"],
    },
    {
        title: "EU Cyber Resilience Act",
        code: "LFEL1001",
        org: "OpenSSF",
        date: "May 2025",
        image: "/achievements/eu-cra.png",
        description:
            "Understanding the EU Cyber Resilience Act: compliance, secure development and risk management for digital products.",
        points: [
            "Legal framework and core principles",
            "SSDLC practices aligned with EU standards",
            "Impact on open source supply chains",
        ],
        tags: ["Cybersecurity", "Compliance", "EU regulation"],
    },
]
