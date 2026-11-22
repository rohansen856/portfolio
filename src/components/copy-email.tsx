"use client"

import { useState } from "react"

import { Check, Copy } from "@/components/icons/ui"

export function CopyEmail({ email }: { email: string }) {
    const [copied, setCopied] = useState(false)
    return (
        <button
            type="button"
            onClick={async () => {
                try {
                    await navigator.clipboard.writeText(email)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 1600)
                } catch {
                    window.location.href = `mailto:${email}`
                }
            }}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-body-s text-text transition-[border-color,background-color] duration-150 ease-out hover:border-muted hover:bg-surface"
            aria-label={copied ? "Email address copied" : `Copy ${email}`}
        >
            {copied ? <Check className="text-ok" /> : <Copy />}
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
    )
}
