import type { SVGProps } from "react"

type P = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 16, ...rest }: P) {
    return {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": true,
        focusable: false,
        ...rest,
    } as const
}

export const ArrowUpRight = (p: P) => (
    <svg {...base(p)}>
        <path
            d="M4.5 11.5 11.5 4.5M11.5 4.5h-6M11.5 4.5v6"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const ArrowDown = (p: P) => (
    <svg {...base(p)}>
        <path
            d="M8 3v10M4 9l4 4 4-4"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const ArrowUp = (p: P) => (
    <svg {...base(p)}>
        <path
            d="M8 13V3M4 7l4-4 4 4"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const GitHub = (p: P) => (
    <svg {...base(p)} fill="currentColor">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
)

export const Globe = (p: P) => (
    <svg {...base(p)} stroke="currentColor" strokeWidth={1.4}>
        <circle cx="8" cy="8" r="6.5" />
        <path d="M1.5 8h13M8 1.5c2 2.2 2 10.8 0 13M8 1.5c-2 2.2-2 10.8 0 13" />
    </svg>
)

export const Doc = (p: P) => (
    <svg {...base(p)} stroke="currentColor" strokeWidth={1.4}>
        <path d="M4 1.5h5.5L13 5v9.5H4z" />
        <path d="M9 1.5V5h4M6 8.5h5M6 11h5" />
    </svg>
)

export const Lock = (p: P) => (
    <svg {...base(p)} stroke="currentColor" strokeWidth={1.4}>
        <rect x="3" y="7" width="10" height="7.5" rx="1.5" />
        <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
)

export const Copy = (p: P) => (
    <svg {...base(p)} stroke="currentColor" strokeWidth={1.4}>
        <rect x="5" y="5" width="9" height="9" rx="2" />
        <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
    </svg>
)

export const Check = (p: P) => (
    <svg {...base(p)}>
        <path
            d="M3 8.5 6.5 12 13 4.5"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const Plus = (p: P) => (
    <svg {...base(p)} viewBox="0 0 12 12">
        <path d="M6 1.5v9M1.5 6h9" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
)

export const Close = (p: P) => (
    <svg {...base(p)} viewBox="0 0 12 12">
        <path
            d="m2 2 8 8M10 2l-8 8"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
        />
    </svg>
)

export const Chevron = (p: P) => (
    <svg {...base(p)}>
        <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const Menu = (p: P) => (
    <svg {...base(p)} viewBox="0 0 14 14">
        <path d="M1 4h12M1 10h12" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" />
    </svg>
)

export const Play = (p: P) => (
    <svg {...base(p)} viewBox="0 0 18 18">
        <path d="M5 3.5v11l9-5.5z" fill="currentColor" />
    </svg>
)

export const Pause = (p: P) => (
    <svg {...base(p)} viewBox="0 0 18 18">
        <path d="M5 3.5h2.75v11H5zM10.25 3.5H13v11h-2.75z" fill="currentColor" />
    </svg>
)

export const Mail = (p: P) => (
    <svg {...base(p)} stroke="currentColor" strokeWidth={1.4}>
        <rect x="1.5" y="3" width="13" height="10" rx="2" />
        <path d="m2 4.5 6 4.5 6-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)
