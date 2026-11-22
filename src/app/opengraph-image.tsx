import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { profile } from "@/content/profile"

export const alt = `${profile.name} - ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const fonts = join(process.cwd(), "node_modules/geist/dist/fonts")

export default async function Image() {
    const [semibold, mono, portrait] = await Promise.all([
        readFile(join(fonts, "geist-sans/Geist-SemiBold.ttf")),
        readFile(join(fonts, "geist-mono/GeistMono-Regular.ttf")),
        readFile(join(process.cwd(), "public", profile.portrait)),
    ])
    const src = `data:image/png;base64,${portrait.toString("base64")}`

    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                background: "#0A0A0B",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100].map((x) => (
                <div
                    key={x}
                    style={{
                        position: "absolute",
                        left: x,
                        top: 0,
                        width: 1,
                        height: 630,
                        background: "#1F1F23",
                    }}
                />
            ))}
            <div
                style={{
                    position: "absolute",
                    right: 60,
                    top: 110,
                    width: 400,
                    height: 400,
                    borderRadius: 400,
                    background: "linear-gradient(180deg, #FF6B33, #D9400F)",
                }}
            />
            <img
                src={src}
                width={396}
                height={518}
                style={{ position: "absolute", right: 62, bottom: 0 }}
                alt=""
            />
            <div
                style={{ display: "flex", flexDirection: "column", padding: "90px 80px", gap: 28 }}
            >
                <div
                    style={{ fontFamily: "Mono", fontSize: 20, color: "#FF5B1F", letterSpacing: 2 }}
                >
                    BACKEND & OPEN SOURCE ENGINEER
                </div>
                <div
                    style={{
                        display: "flex",
                        fontFamily: "Geist",
                        fontSize: 128,
                        color: "#EDEDEF",
                        letterSpacing: -6,
                        lineHeight: 1,
                    }}
                >
                    Rohan Sen<span style={{ color: "#FF5B1F" }}>.</span>
                </div>
                <div
                    style={{
                        fontFamily: "Geist",
                        fontSize: 30,
                        color: "#8A8A93",
                        width: 600,
                        lineHeight: 1.35,
                    }}
                >
                    Rust, Go & TypeScript systems. ESoC · LFX · Summer of Bitcoin · C4GT. 8×
                    hackathon winner.
                </div>
                <div style={{ fontFamily: "Mono", fontSize: 20, color: "#EDEDEF", marginTop: 24 }}>
                    rcsen.vercel.app
                </div>
            </div>
        </div>,
        {
            ...size,
            fonts: [
                { name: "Geist", data: semibold, weight: 600, style: "normal" },
                { name: "Mono", data: mono, weight: 400, style: "normal" },
            ],
        }
    )
}
