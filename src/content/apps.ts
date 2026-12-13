import { profile } from "@/content/profile"

/** Invite-only Android apps (Google Play closed testing). Order is display order. */
export type App = {
    name: string
    packageId: string
    summary: string
    stack: string[]
    icon: string
}

export const apps: App[] = [
    {
        name: "Party!",
        packageId: "cool.party.game",
        summary:
            "A party game for nights in with friends - pass the phone, play a round, laugh a lot.",
        stack: ["Party game"],
        icon: "/apps/party.png",
    },
    {
        name: "UniConn",
        packageId: "app.uniconn.client",
        summary:
            "Private, end-to-end encrypted messaging and file sharing between your own devices.",
        stack: ["Flutter", "Rust"],
        icon: "/apps/uniconn.png",
    },
    {
        name: "Knock",
        packageId: "app.knock.knock",
        summary:
            "Exclusive dating built on mutual interest - you only meet people who want to meet you too.",
        stack: ["Flutter", "FastAPI"],
        icon: "/apps/knock.png",
    },
]

/** mailto: link that opens a pre-filled invite request for one app. */
export function inviteHref(app: App) {
    const subject = `Early access request - ${app.name}`
    const body = [
        "Hi Rohan,",
        "",
        `I'd like early access to ${app.name}.`,
        "",
        `App: ${app.name}`,
        "Google Play email: ",
        "Phone model: ",
        "",
        "Thanks!",
    ].join("\n")
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
