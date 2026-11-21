/* Line-art illustrations for featured projects (Figma: art/*). 240x160, accent = #FF5B1F. */
const L = "#3A3A42"
const A = "#FF5B1F"
const M = "#8A8A93"
const svg = {
    width: 240,
    height: 160,
    viewBox: "0 0 240 160",
    fill: "none",
    "aria-hidden": true,
} as const

function UniConn() {
    return (
        <svg {...svg}>
            <rect x="20" y="50" width="44" height="74" rx="8" stroke={L} strokeWidth="1.5" />
            <rect x="176" y="40" width="48" height="84" rx="8" stroke={L} strokeWidth="1.5" />
            <path
                className="art-flow"
                d="M64 80C100 20 140 20 176 72"
                stroke={A}
                strokeWidth="1.5"
                strokeDasharray="4 5"
            />
            <path
                d="M64 100C100 140 140 140 176 104"
                stroke={L}
                strokeWidth="1.5"
                strokeDasharray="4 5"
            />
            <circle cx="120" cy="36" r="12" fill="#0A0A0B" stroke={A} strokeWidth="1.5" />
            <rect x="115" y="34" width="10" height="7" rx="1.5" fill={A} />
            <path d="M117 34v-2.5a3 3 0 0 1 6 0V34" stroke={A} strokeWidth="1.4" />
        </svg>
    )
}

function ConnRelay() {
    return (
        <svg {...svg}>
            <rect x="18" y="44" width="40" height="72" rx="8" stroke={L} strokeWidth="1.5" />
            <path d="M28 100h20" stroke={L} strokeWidth="1.5" />
            <circle cx="120" cy="80" r="16" stroke={A} strokeWidth="1.5" />
            <circle cx="120" cy="80" r="4" fill={A} />
            <path
                className="art-flow"
                d="M58 80h46M136 80h46"
                stroke={A}
                strokeWidth="1.5"
                strokeDasharray="3 4"
            />
            <rect x="182" y="52" width="40" height="16" rx="3" stroke={L} strokeWidth="1.5" />
            <rect x="182" y="72" width="40" height="16" rx="3" stroke={L} strokeWidth="1.5" />
            <rect x="182" y="92" width="40" height="16" rx="3" stroke={L} strokeWidth="1.5" />
            <circle cx="214" cy="60" r="2" fill={A} />
            <text x="186" y="128" fontFamily="var(--font-mono)" fontSize="9" fill={M}>
                $ tmux
            </text>
        </svg>
    )
}

function FastRAG() {
    const dots = [
        [130, 40],
        [160, 60],
        [150, 96],
        [190, 44],
        [205, 90],
        [176, 118],
        [130, 118],
        [214, 124],
    ]
    return (
        <svg {...svg}>
            <rect x="22" y="38" width="52" height="66" rx="4" stroke={L} strokeWidth="1.5" />
            <rect
                x="30"
                y="30"
                width="52"
                height="66"
                rx="4"
                fill="#0A0A0B"
                stroke={L}
                strokeWidth="1.5"
            />
            <path d="M40 48h32M40 58h26M40 68h30" stroke={L} strokeWidth="1.5" />
            {dots.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={L} />
            ))}
            <circle cx="170" cy="78" r="5" fill={A} />
            <path d="M170 78 160 60M170 78l-20 18M170 78l35 12" stroke={A} />
            <path
                className="art-flow"
                d="M84 64h30"
                stroke={A}
                strokeWidth="1.5"
                strokeDasharray="3 4"
            />
        </svg>
    )
}

function Hydra() {
    return (
        <svg {...svg}>
            <rect x="20" y="66" width="44" height="28" rx="6" stroke={L} strokeWidth="1.5" />
            <circle cx="110" cy="80" r="12" stroke={A} strokeWidth="1.5" />
            <circle cx="110" cy="80" r="4" fill={A} />
            <path d="M64 80h34" stroke={L} strokeWidth="1.5" />
            {[28, 54, 80, 106, 132].map((y) => (
                <g key={y}>
                    <path
                        className={y === 80 ? "art-flow" : undefined}
                        d={`M122 80C160 80 160 ${y} 190 ${y}`}
                        stroke={y === 80 ? A : L}
                        strokeWidth="1.5"
                        strokeDasharray={y === 80 ? "4 4" : undefined}
                    />
                    <rect
                        x="190"
                        y={y - 9}
                        width="30"
                        height="18"
                        rx="4"
                        stroke={y === 80 ? A : L}
                        strokeWidth="1.5"
                    />
                </g>
            ))}
        </svg>
    )
}

function Sentinel() {
    return (
        <svg {...svg}>
            {[20, 40, 60].map((r) => (
                <circle key={r} cx="120" cy="80" r={r} stroke={L} strokeWidth="1.5" />
            ))}
            <path d="M120 80V20a60 60 0 0 1 52 30z" fill={A} fillOpacity="0.18" />
            <path d="M120 80l52-30" stroke={A} strokeWidth="1.5" />
            <circle cx="150" cy="52" r="3.5" fill={A} />
            <circle cx="92" cy="104" r="2.5" fill={M} />
            <circle cx="160" cy="110" r="2.5" fill={M} />
            <path
                className="art-flow"
                d="M60 80H30M180 80h30"
                stroke={L}
                strokeWidth="1.5"
                strokeDasharray="2 4"
            />
        </svg>
    )
}

function GitEditor() {
    return (
        <svg {...svg}>
            <path d="M20 96h200" stroke={L} strokeWidth="1.5" />
            {[40, 80, 120, 160, 200].map((x, i) => (
                <circle
                    key={x}
                    cx={x}
                    cy="96"
                    r="7"
                    fill="#0A0A0B"
                    stroke={i === 2 ? A : L}
                    strokeWidth="1.5"
                />
            ))}
            <path
                className="art-flow"
                d="M80 96c16 0 20-44 40-44h80"
                stroke={A}
                strokeWidth="1.5"
                strokeDasharray="4 4"
            />
            <circle cx="160" cy="52" r="7" fill="#0A0A0B" stroke={A} strokeWidth="1.5" />
            <circle cx="200" cy="52" r="7" fill={A} />
            <text x="104" y="130" fontFamily="var(--font-mono)" fontSize="9" fill={M}>
                --keep-dates
            </text>
        </svg>
    )
}

export const projectArt: Record<string, () => React.JSX.Element> = {
    UniConn,
    ConnRelay,
    FastRAG,
    Hydra,
    Sentinel,
    "git-editor": GitEditor,
}
