export type Achievement = {
    title: string
    org: string
    date: string
    note?: string
    url?: string
    image?: string
}

export const hackathons: Achievement[] = [
    { title: "HackBit'26 - Gemini Track Winner", org: "MLH", date: "Feb 2026", note: "CodeAider, an AI competitive-programming mentor", url: "https://devpost.com/software/codeaider", image: "/achievements/hackbit.png" },
    { title: "Smart India Hackathon '25 - Finalist", org: "NTRO", date: "Nov 2025", note: "APT detection on the ELK Stack", url: "https://sih.gov.in/sih2025/screeningresult-batch1", image: "/achievements/SIH.png" },
    { title: "Innowave'25 - Winner", org: "Cognizance, IIT Roorkee", date: "Mar 2025", image: "/achievements/cognizance.png" },
    { title: "Kshitij'25 - Dual Track Winner", org: "IIT Kharagpur", date: "Jan 2025", note: "Zero Trust Architecture · East India Blockchain Summit", image: "/achievements/kshitij.png" },
    { title: "Techkriti'24 - Dual Track Winner", org: "IIT Kanpur", date: "Mar 2024", note: "Web Development · Cybersecurity", image: "/achievements/techkriti.jpg" },
    { title: "MAD4CAD - 2nd Place", org: "IIITDM Jabalpur", date: "Aug 2024", image: "/achievements/mad4cad.jpeg" },
]

export const openSource: Achievement[] = [
    { title: "European Summer of Code '26", org: "OpenML · AIonDemand", date: "2025–26", image: "/experience/esoc.png" },
    { title: "Summer of Bitcoin '25", org: "Braidpool", date: "2025", url: "https://drive.google.com/file/d/1HTbYnxABCg3yzGmWDIRxXma6Zcl9WRbS/view", image: "/achievements/sob.png" },
    { title: "LFX Mentorship '25", org: "Open Mainframe Project", date: "2025", url: "https://drive.google.com/file/d/11i4PnTUlTfQTwl6RvNEyO40iqadD5cPb/view?usp=sharing", image: "/achievements/lfx.png" },
    { title: "C4GT DMP '25", org: "Code for GovTech", date: "2025", url: "https://dway.io/b/fb044eba-ce32-4557-854f-33a40b6501e8?pdf=1", image: "/achievements/c4gt.png" },
    { title: "BSoC'24 - 1st Place", org: "BitByte, IIITDMJ", date: "Aug 2024", url: "https://www.instagram.com/p/C-LNHSNtbk3/", image: "/achievements/BSOC.png" },
    { title: "Hacktoberfest", org: "DigitalOcean", date: "2024 · 2025", image: "/achievements/hacktoberfest.png" },
]

export const leadership: Achievement[] = [
    { title: "Blockchain Lead", org: "BitByte, the Programming Club, IIITDMJ", date: "2024 - now", image: "/achievements/bitbyte.png" },
    { title: "Community Coordinator", org: "LF Decentralized Trust", date: "2025 - now", image: "/achievements/lfdt.png" },
    { title: "Pathway Blogathon - Top 5", org: "Steamlink", date: "Dec 2024", image: "/achievements/pathway.png" },
]

export const certifications: Achievement[] = [
    { title: "Linux Kernel Development", org: "Mainline contributor", date: "2024", image: "/achievements/kernel.png" },
    { title: "Introduction to Kubernetes", org: "CNCF", date: "2024", image: "/achievements/kubernetes-intro.png" },
    { title: "OSS Software Security Essentials", org: "OpenSSF", date: "2024", image: "/achievements/oss-software-security.png" },
    { title: "OSS Supply Chain Security", org: "Course", date: "2024", image: "/achievements/oss-supply-chain-security.png" },
    { title: "OSS Security Management", org: "OpenSSF", date: "2024", image: "/achievements/oss-security-management.png" },
    { title: "EU Cyber Resilience Act", org: "Training", date: "2025", image: "/achievements/eu-cra.png" },
]
