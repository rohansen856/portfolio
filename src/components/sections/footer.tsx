export function Footer() {
    return (
        <footer className="border-t border-line px-5 py-6 md:px-12 md:py-7">
            <div className="mx-auto flex max-w-[1344px] flex-col gap-1.5 md:flex-row md:items-center md:justify-between">
                <p className="text-label text-subtle">© {new Date().getFullYear()} Rohan Sen</p>
                <p className="text-label text-subtle">Built with Next.js · Hosted on Vercel</p>
                <a
                    href="#top"
                    className="hidden text-label text-muted transition-colors hover:text-text md:inline"
                >
                    Back to top ↑
                </a>
            </div>
        </footer>
    )
}
