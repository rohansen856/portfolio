export type SocialLink = {
    name: string
    handle: string
    href: string
    kind: "social" | "coding"
}

export const links: SocialLink[] = [
    {
        name: "GitHub",
        handle: "rohansen856",
        href: "https://github.com/rohansen856",
        kind: "social",
    },
    {
        name: "LinkedIn",
        handle: "rohansen856",
        href: "https://www.linkedin.com/in/rohansen856/",
        kind: "social",
    },
    { name: "X", handle: "@rohansen856", href: "https://x.com/rohansen856", kind: "social" },
    {
        name: "Medium",
        handle: "@rohansen856",
        href: "https://medium.com/@rohansen856",
        kind: "social",
    },
    {
        name: "Instagram",
        handle: "rcsen856",
        href: "https://www.instagram.com/rcsen856",
        kind: "social",
    },
    {
        name: "LeetCode",
        handle: "rohansen856",
        href: "https://leetcode.com/rohansen856",
        kind: "coding",
    },
    {
        name: "Codeforces",
        handle: "rohansen856",
        href: "https://codeforces.com/profile/rohansen856",
        kind: "coding",
    },
    {
        name: "CodeChef",
        handle: "rohansen856",
        href: "https://www.codechef.com/users/rohansen856",
        kind: "coding",
    },
]

export const nav = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "apps", label: "Apps" },
    { id: "projects", label: "Projects" },
    { id: "achievements", label: "Achievements" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
] as const
