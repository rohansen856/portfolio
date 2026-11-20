export type ProjectCategory = "Backend" | "Cloud & Infra" | "AI / ML" | "Apps" | "Tools" | "Web"

export type Project = {
    name: string
    summary: string
    category: ProjectCategory
    /** Optional display label overriding the category on featured cards */
    label?: string
    stack: string[]
    github?: string
    /** Product or demo site */
    website?: string
    docs?: string
    /** Package registry page (crates.io, npm, ...) */
    package?: string
    private?: boolean
    /** Featured cards only: short sticker label, e.g. "LIVE" */
    sticker?: string
    /** Featured cards only: short spec lines shown on the card */
    highlights?: string[]
    featured?: boolean
}

const gh = (repo: string) => `https://github.com/rohansen856/${repo}`

export const projects: Project[] = [
    // ── Featured ────────────────────────────────────────────────
    {
        name: "UniConn",
        summary:
            "End-to-end encrypted communication between a person's own paired devices - a memory-safe Rust core behind a Flutter client.",
        category: "Apps",
        stack: ["Rust", "Flutter", "MLS", "libp2p"],
        website: "https://uniconn.live",
        private: true,
        featured: true,
        sticker: "PRIVATE BETA",
        highlights: [
            "MLS over pairwise conversations",
            "Noise/SAS same-LAN pairing",
            "Content-blind relay network",
        ],
    },
    {
        name: "ConnRelay",
        summary:
            "Secure terminal access from your phone to your Linux machines from any network - no VPN, no open SSH port.",
        category: "Cloud & Infra",
        stack: ["Go", "WebRTC", "TURN", "tmux"],
        github: gh("ConnRelay"),
        featured: true,
        sticker: "SELF-HOSTED",
        highlights: [
            "P2P WebRTC with TURN fallback",
            "QR pairing, per-device keys",
            "Persistent tmux sessions",
        ],
    },
    {
        name: "FastRAG",
        summary:
            "Voice-enabled, multilingual, source-grounded RAG with hybrid retrieval, reranking and citation validation.",
        category: "AI / ML",
        stack: ["FastAPI", "LlamaIndex", "Qdrant", "Redis"],
        github: gh("FastRAG"),
        website: "https://fastrag.vercel.app",
        featured: true,
        sticker: "LIVE",
        highlights: [
            "Dense + BM25 with RRF",
            "Cross-encoder reranking",
            "Sub-200ms local retrieval",
        ],
    },
    {
        name: "Hydra",
        summary:
            "A lightweight serverless compute platform in C++20, inspired by AWS Lambda and OpenFaaS.",
        category: "Cloud & Infra",
        stack: ["C++20", "Docker", "Prometheus"],
        github: gh("Hydra"),
        featured: true,
        sticker: "C++20",
        highlights: [
            "Process-isolated workers",
            "Bounded queue + autoscaling hooks",
            "Polyglot handlers",
        ],
    },
    {
        name: "Sentinel",
        summary:
            "APT detection on the ELK Stack - real-time rules for brute force, lateral movement, PowerShell abuse and exfiltration.",
        category: "Cloud & Infra",
        label: "Security",
        stack: ["Elasticsearch", "Logstash", "Kibana"],
        github: gh("elk-stack-monitoring"),
        docs: "https://sentinel-advanced-threat-detection-system.readthedocs.io/en/latest/",
        featured: true,
        sticker: "SIH'25 FINALIST",
        highlights: ["APT lifecycle detection", "Risk-scored alerting", "Shortlisted by NTRO"],
    },
    {
        name: "git-editor",
        summary:
            "Rust CLI that rewrites Git commit metadata - author, email, dates, messages - for a branch, a commit or a range.",
        category: "Tools",
        stack: ["Rust", "git2", "clap"],
        github: gh("git-editor"),
        package: "https://crates.io/crates/git-editor",
        docs: "https://rohansen856.github.io/git-editor/",
        featured: true,
        sticker: "ON CRATES.IO",
        highlights: [
            "Minimal, signature-safe rewrites",
            "--simulate exact previews",
            "Agent-friendly --json mode",
        ],
    },

    // ── Index ───────────────────────────────────────────────────
    {
        name: "RCMail",
        summary:
            "Backend-first email platform MVP - auth, mailbox provisioning, drafts and MinIO attachments.",
        category: "Backend",
        stack: ["Rust", "PostgreSQL", "MinIO"],
        github: gh("rcmail"),
    },
    {
        name: "Campusorbit",
        summary:
            "Campus platform for IIT/IIIT/NIT students - schedules, attendance, clubs and community.",
        category: "Apps",
        stack: ["Flutter", "Rust", "Next.js", "PostgreSQL"],
        github: gh("campusorbit-web"),
        website: "https://campusorbit.vercel.app",
    },
    {
        name: "NetMint",
        summary:
            "A host phone sells spare 5G to nearby devices over a metered TLS tunnel with UPI-first payments.",
        category: "Apps",
        stack: ["Kotlin", "Flutter", "Fastify", "PostgreSQL"],
        github: gh("NetMint"),
        website: "https://netmint.vercel.app",
    },
    {
        name: "Business Entity Resolution",
        summary:
            "Amazon ML Challenge 2026 - dense retrieval blocking plus two-stage LightGBM matching.",
        category: "AI / ML",
        stack: ["Python", "LightGBM", "GPU retrieval"],
        private: true,
    },
    {
        name: "Rust Microservices",
        summary:
            "Two services over Postgres and Kafka with a load balancer, rate limiter and Prometheus/Grafana.",
        category: "Cloud & Infra",
        stack: ["Rust", "Kafka", "Prometheus", "Grafana"],
        github: gh("rust-microservice"),
    },
    {
        name: "FigBridge",
        summary:
            "Links code, Figma nodes and Claude Code through stable IDs in comments - VS Code extension + MCP server.",
        category: "Tools",
        stack: ["TypeScript", "VS Code", "MCP"],
        github: gh("FigBridge"),
    },
    {
        name: "Know Your Leaders",
        summary: "Neutral, source-first directory of India's public office-holders.",
        category: "Web",
        stack: ["Next.js 16", "Postgres", "Drizzle", "S3"],
        github: gh("indian-politics"),
        website: "https://indian-politics.vercel.app",
    },
    {
        name: "Medico24",
        summary: "Health companion app with AI-assisted diagnostics and accessible care flows.",
        category: "Apps",
        stack: ["Flutter", "FastAPI", "ML", "Next.js"],
        website: "https://medico24.in",
        private: true,
    },
    {
        name: "UPI Tracker",
        summary:
            "Offline-first Android ledger for UPI payments across apps and banks, filtered by an on-device ML cascade.",
        category: "AI / ML",
        stack: ["Dart", "On-device ML", "SQLite"],
        github: gh("UPITracker"),
    },
    {
        name: "Knock",
        summary: "Reciprocal dating recommendation backend and app for an India pilot.",
        category: "Apps",
        stack: ["FastAPI", "Flutter", "Recsys"],
        private: true,
    },
    {
        name: "Footfall",
        summary: "Footfall analytics with real-time engagement dashboards.",
        category: "Web",
        stack: ["Next.js", "TypeScript"],
        private: true,
    },
    {
        name: "Zardoz",
        summary: "Community and marketplace app for zardozi embroidery artisans.",
        category: "Apps",
        stack: ["Flutter", "Dart"],
        github: gh("zardoz"),
    },
    {
        name: "PracticeQL",
        summary: "SQL playground with guided tutorials, challenges and visual schema diagrams.",
        category: "Web",
        stack: ["Next.js", "SQL"],
        github: gh("practiceql"),
    },
    {
        name: "netscore",
        summary: "Crowdsourced speed tests visualised on a heat map and trends dashboard.",
        category: "Web",
        stack: ["Next.js", "Express", "MongoDB"],
        github: gh("netscore"),
        website: "https://netscore-brown.vercel.app",
    },
    {
        name: "Veil",
        summary: "Decentralised medical records with patient privacy at the core.",
        category: "Apps",
        stack: ["Ethereum", "TypeScript"],
        github: gh("decentralized_medcal"),
    },
    {
        name: "Signal Protocol Server",
        summary: "Signal Protocol server providing end-to-end encrypted messaging.",
        category: "Backend",
        stack: ["Rust", "Crypto"],
        github: gh("signal-protocol-server"),
    },
    {
        name: "Go Chat with DB",
        summary: "Real-time WebSocket chat with persistent storage.",
        category: "Backend",
        stack: ["Go", "WebSockets"],
        github: gh("go-chat-with-db"),
    },
    {
        name: "Go Bulk Mailer",
        summary: "Scalable email queue on Redis with retries and templates.",
        category: "Backend",
        stack: ["Go", "Redis"],
        github: gh("redis-go-mailing-bulk"),
    },
    {
        name: "Go Smart Contracts",
        summary: "Blockchain contracts written in Go.",
        category: "Backend",
        stack: ["Go", "Blockchain"],
        github: gh("go-blockchain"),
    },
    {
        name: "Rust Backend",
        summary: "Full-scale, type-safe Rust backend on PostgreSQL.",
        category: "Backend",
        stack: ["Rust", "PostgreSQL"],
        github: gh("rust_postgres"),
    },
    {
        name: "Rust Kafka",
        summary: "Kafka producer/consumer service in Rust, bootstrapped with ZooKeeper.",
        category: "Cloud & Infra",
        stack: ["Rust", "Kafka"],
        github: gh("rust-kafka"),
    },
    {
        name: "gRPC in Rust",
        summary: "gRPC server and client in Rust using Tonic.",
        category: "Cloud & Infra",
        stack: ["Rust", "Tonic", "gRPC"],
        github: gh("gRPC_rust"),
    },
    {
        name: "RMF Simulator",
        summary: "z/OS RMF Monitor III data simulator that feeds monitoring stacks.",
        category: "Cloud & Infra",
        stack: ["Python", "FastAPI", "Prometheus"],
        github: gh("rmf-simulator"),
    },
    {
        name: "findface",
        summary:
            "Face-to-web reverse search with local verification and on-chain evidence anchoring.",
        category: "AI / ML",
        stack: ["Python", "CV", "Polygon"],
        github: gh("findface"),
    },
    {
        name: "RRWEI-SM",
        summary: "Reversible watermarking in encrypted images with secure multi-party computation.",
        category: "AI / ML",
        stack: ["Python", "Cryptography"],
        github: gh("RRWEI-SM"),
    },
    {
        name: "Sign Language Detection",
        summary: "Real-time sign language recognition in PyTorch.",
        category: "AI / ML",
        stack: ["PyTorch", "CV"],
        github: gh("sign-language-detection-pytorch"),
    },
    {
        name: "Ollama MCP Agent",
        summary: "Local Ollama agent speaking the Model Context Protocol.",
        category: "AI / ML",
        stack: ["Python", "Ollama", "MCP"],
        github: gh("ollama_mcp_agent"),
    },
    {
        name: "GitShift",
        summary: "Manage multiple GitHub/GitLab/Bitbucket accounts from one machine.",
        category: "Tools",
        stack: ["Rust", "CLI"],
        github: gh("gitshift"),
    },
    {
        name: "TellMe CLI",
        summary: "Minimal CLI for HTML generation, connectivity checks and Weaviate operations.",
        category: "Tools",
        stack: ["Go", "Weaviate"],
        github: gh("tellme"),
    },
    {
        name: "Zealtech",
        summary: "Marketing site for a media agency with rich motion.",
        category: "Web",
        stack: ["Next.js", "Framer Motion"],
        github: gh("digi-marketing"),
        website: "https://zealtech.vercel.app",
    },
    {
        name: "BetterMindLabs",
        summary: "Course marketing site for AI/ML and app development bootcamps.",
        category: "Web",
        stack: ["Next.js"],
        github: gh("tech-tank"),
        website: "https://finance-dost.vercel.app",
    },
    {
        name: "Vision AI",
        summary: "Freelance landing site for the Vision AI team.",
        category: "Web",
        stack: ["React", "Vite"],
        github: gh("ui-package"),
        website: "https://ui-package.vercel.app",
    },
    {
        name: "Windows 95 GUI",
        summary: "A Windows 95–inspired desktop interface in the browser.",
        category: "Web",
        stack: ["Next.js"],
        github: gh("win95"),
    },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const indexProjects = projects.filter((p) => !p.featured)
export const projectCategories: ProjectCategory[] = [
    "Backend",
    "Cloud & Infra",
    "AI / ML",
    "Apps",
    "Tools",
    "Web",
]
