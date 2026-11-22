import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"

import "./globals.css"

import { profile } from "@/content/profile"
import { jsonLd, site } from "@/lib/seo"

/**
 * Scroll reveal, run at parse time (no hydration wait): one IntersectionObserver
 * marks [data-reveal] elements in view once; siblings stagger via --i.
 */
const revealScript = `(function(){var e=[].slice.call(document.querySelectorAll('[data-reveal]')),m=new Map();e.forEach(function(n){var p=n.parentElement,i=m.get(p)||0;n.style.setProperty('--i',String(Math.min(i,6)));m.set(p,i+1)});if(!('IntersectionObserver' in window)){e.forEach(function(n){n.dataset.inview='true'});return}var o=new IntersectionObserver(function(x){x.forEach(function(t){if(t.isIntersecting){t.target.dataset.inview='true';o.unobserve(t.target)}})},{threshold:0.15,rootMargin:'0px 0px -5% 0px'});e.forEach(function(n){o.observe(n)})})()`

export const viewport: Viewport = {
    themeColor: "#0a0a0b",
    colorScheme: "dark",
}

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s | ${profile.name}` },
    description: site.description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: site.url }],
    creator: profile.name,
    keywords: [
        "Rohan Sen",
        "Rohan Chandra Sen",
        "rohansen856",
        "rcsen",
        "backend engineer",
        "open source developer",
        "Rust developer",
        "Go developer",
        "distributed systems",
        "DevOps",
        "blockchain developer",
        "IIITDM Jabalpur",
        "Summer of Bitcoin",
        "LFX mentorship",
        "European Summer of Code",
        "portfolio",
    ],
    alternates: { canonical: "/" },
    openGraph: {
        type: "profile",
        locale: "en_US",
        url: "/",
        siteName: profile.name,
        title: site.title,
        description: site.description,
        firstName: "Rohan",
        lastName: "Sen",
        username: profile.handle,
    },
    twitter: {
        card: "summary_large_image",
        title: site.title,
        description: site.description,
        creator: "@rohansen856",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    icons: { icon: "/favicon.ico" },
    category: "technology",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`${GeistSans.variable} ${GeistMono.variable}`}
            suppressHydrationWarning
        >
            <head>
                {/* Marks JS as available before paint so scroll-reveal never hides content without JS. */}
                <script
                    dangerouslySetInnerHTML={{ __html: "document.documentElement.dataset.js=''" }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd()).replace(/</g, "\\u003c"),
                    }}
                />
            </head>
            <body className="min-h-dvh bg-bg text-text antialiased">
                <a
                    href="#about"
                    className="sr-only z-[100] rounded-full bg-accent px-4 py-2 text-body-s text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
                >
                    Skip to content
                </a>
                {children}
                <script dangerouslySetInnerHTML={{ __html: revealScript }} />
                {process.env.VERCEL ? <Analytics /> : null}
            </body>
        </html>
    )
}
