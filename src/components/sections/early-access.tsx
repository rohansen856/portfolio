import Image from "next/image"

import { apps, inviteHref } from "@/content/apps"
import { Section } from "@/components/ui/section"
import { BrandIcon } from "@/components/icons/brand"
import { Mail } from "@/components/icons/ui"

const intro =
    "A few apps I've built that are invite-only for now. Ask for an invite and I'll send you a link to install it from Google Play."

const steps = [
    {
        title: "Request an invite",
        desktop:
            "Tap the button. Your mail app opens with the app name and subject filled in - just hit send.",
        mobile: "Your mail app opens with everything filled in - just hit send.",
    },
    {
        title: "I send you an invite",
        desktop:
            "I add the email you wrote from to the invite list. Use the one signed in to Google Play on your phone.",
        mobile: "Write from the email you use on Google Play.",
    },
    {
        title: "Install from Google Play",
        desktop:
            "Open the link I send back and install it like any other app. Updates arrive automatically.",
        mobile: "Open the link I send back and install it like any other app.",
    },
]

/** Figma: EarlyAccess section + AppCard. */
export function EarlyAccess() {
    return (
        <Section id="apps" index="03 / Early access" title="Early access to my apps." aside={intro}>
            <p className="-mt-2 text-body-s text-muted md:hidden" data-reveal>
                {intro}
            </p>

            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {apps.map((app) => (
                    <li
                        key={app.packageId}
                        data-reveal
                        className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 transition-[border-color] duration-150 ease-out hover:border-line-strong"
                    >
                        <div className="flex items-center justify-between">
                            <Image
                                src={app.icon}
                                alt={`${app.name} app icon`}
                                width={64}
                                height={64}
                                className="size-16 rounded-2xl border border-white/10"
                            />
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/8 px-2.5 py-[5px] text-label text-accent">
                                <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                                Invite only
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col gap-2">
                            <h3 className="text-h3 text-text">{app.name}</h3>
                            <p className="text-body-s text-muted">{app.summary}</p>
                        </div>

                        <div className="flex items-center gap-2 text-label text-subtle">
                            <BrandIcon name="Google Play" size={14} />
                            <span>Android · Google Play</span>
                            <span className="ml-auto hidden md:inline">
                                {app.stack.join(" · ")}
                            </span>
                        </div>

                        <div className="flex flex-col items-center gap-2.5 border-t border-line pt-5">
                            <a
                                href={inviteHref(app)}
                                aria-label={`Request an invite to ${app.name} by email`}
                                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-[18px] py-3 text-body-s font-medium text-accent-ink transition-[background-color,transform] duration-150 ease-out hover:bg-[#ff6f3a] active:scale-[0.97]"
                            >
                                <Mail size={16} />
                                Request an invite
                            </a>
                            <p className="text-label text-subtle">Opens a pre-filled email</p>
                        </div>
                    </li>
                ))}
            </ul>

            <ol
                className="grid overflow-hidden rounded-2xl border border-line md:grid-cols-3"
                data-reveal
            >
                {steps.map((s, i) => (
                    <li
                        key={s.title}
                        className="flex gap-3.5 border-line px-[18px] py-4 not-first:border-t md:flex-col md:gap-2.5 md:p-6 md:not-first:border-t-0 md:not-first:border-l"
                    >
                        <span className="pt-0.5 text-label text-accent md:pt-0">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex flex-col gap-1 md:gap-2.5">
                            <span className="text-body-m text-text">{s.title}</span>
                            <span className="text-body-s text-muted">
                                <span className="md:hidden">{s.mobile}</span>
                                <span className="hidden md:inline">{s.desktop}</span>
                            </span>
                        </span>
                    </li>
                ))}
            </ol>
        </Section>
    )
}
