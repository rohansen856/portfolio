"use client"

import { useEffect, useRef, useState } from "react"

import { profile } from "@/content/profile"
import { cn } from "@/lib/utils"
import { Pause, Play } from "@/components/icons/ui"

type Tone = keyof typeof profile.voiceover

// Fixed bar heights from the Figma waveform (40 bars).
const BARS = [
    8, 14, 22, 30, 18, 10, 26, 34, 20, 12, 28, 16, 8, 22, 30, 24, 14, 10, 18, 26, 32, 20, 12, 8, 16,
    24, 30, 18, 10, 14, 22, 12, 8, 18, 26, 14, 10, 6, 12, 8,
]

function fmt(sec: number) {
    const s = Math.max(0, Math.round(sec))
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

export function VoiceoverCard() {
    const audio = useRef<HTMLAudioElement>(null)
    const [tone, setTone] = useState<Tone>("serious")
    const [playing, setPlaying] = useState(false)
    const [progress, setProgress] = useState(0)
    const [remaining, setRemaining] = useState<number>(profile.voiceover.serious.seconds)

    useEffect(() => {
        const a = audio.current
        if (!a) return
        const onTime = () => {
            const d = a.duration || profile.voiceover[tone].seconds
            setProgress(a.currentTime / d)
            setRemaining(d - a.currentTime)
        }
        const onEnd = () => {
            setPlaying(false)
            setProgress(0)
            setRemaining(profile.voiceover[tone].seconds)
        }
        a.addEventListener("timeupdate", onTime)
        a.addEventListener("ended", onEnd)
        return () => {
            a.removeEventListener("timeupdate", onTime)
            a.removeEventListener("ended", onEnd)
        }
    }, [tone])

    function toggle() {
        const a = audio.current
        if (!a) return
        if (a.paused) {
            a.play()
                .then(() => setPlaying(true))
                .catch(() => setPlaying(false))
        } else {
            a.pause()
            setPlaying(false)
        }
    }

    function switchTone(next: Tone) {
        if (next === tone) return
        audio.current?.pause()
        setPlaying(false)
        setProgress(0)
        setRemaining(profile.voiceover[next].seconds)
        setTone(next)
    }

    const lit = Math.round(progress * BARS.length)

    return (
        <div className="flex w-full flex-col gap-6 rounded-[14px] border border-line bg-surface p-4 md:w-[480px] md:shrink-0 md:self-start md:rounded-2xl md:p-7">
            <div className="hidden items-center justify-between md:flex">
                <p className="text-label text-accent">AI voiceover</p>
                <p className="text-mono-s text-subtle tabular-nums">{fmt(remaining)}</p>
            </div>

            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={playing ? "Pause voiceover" : "Play voiceover"}
                    className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-150 ease-out hover:scale-[1.04] active:scale-[0.96] md:size-14"
                >
                    {playing ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <div className="flex flex-col gap-0.5 md:gap-1">
                    <p className="text-body-m text-text md:text-h3">About me, narrated</p>
                    <p className="hidden text-body-s text-muted md:block">
                        A walkthrough of my work in my own (AI) voice.
                    </p>
                    <p className="text-label text-muted md:hidden">
                        AI voiceover · {fmt(remaining)}
                    </p>
                </div>
            </div>

            <div className="hidden h-[34px] items-center gap-[3px] md:flex" aria-hidden>
                {BARS.map((h, i) => (
                    <span
                        key={i}
                        className={cn(
                            "w-1.5 origin-center rounded-[3px] transition-colors duration-150",
                            i < lit ? "bg-accent" : "bg-line-strong",
                            playing && "animate-[wave_900ms_ease-in-out_infinite_alternate]"
                        )}
                        style={{ height: h, animationDelay: `${(i % 8) * 90}ms` }}
                    />
                ))}
            </div>

            <div
                role="radiogroup"
                aria-label="Voice tone"
                className="hidden w-fit gap-1 rounded-full border border-line bg-bg p-1 md:flex"
            >
                {(["serious", "enthusiastic"] as const).map((t) => (
                    <button
                        key={t}
                        type="button"
                        role="radio"
                        aria-checked={tone === t}
                        onClick={() => switchTone(t)}
                        className={cn(
                            "rounded-full px-4 py-2 text-body-s capitalize transition-colors duration-150 ease-out",
                            tone === t ? "bg-surface-2 text-text" : "text-muted hover:text-text"
                        )}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <audio ref={audio} src={profile.voiceover[tone].src} preload="none" />
        </div>
    )
}
