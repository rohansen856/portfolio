/** Monochrome brand mark from the cached sprite at /icons/brand.svg. */
export function brandId(name: string) {
    return name
        .toLowerCase()
        .replace("++", "pp")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
}

export function BrandIcon({ name, size = 18 }: { name: string; size?: number }) {
    return (
        <svg width={size} height={size} aria-hidden focusable={false}>
            <use href={`/icons/brand.svg#${brandId(name)}`} />
        </svg>
    )
}
