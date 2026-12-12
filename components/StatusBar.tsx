"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

/** IDE-style status bar: the last strip of the page. */
export default function StatusBar() {
    const { resolvedTheme } = useTheme();
    const [time, setTime] = useState("");
    // The server has no way to know the resolved theme, so rendering it
    // directly produced a text mismatch on hydration — and a mismatch at this
    // depth makes React discard the whole server tree and re-render from
    // scratch, which showed up as a full-page layout shift.
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    useEffect(() => {
        const tick = () =>
            setTime(
                new Date().toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: false,
                    // the label says IST, so show Bangalore time, not the visitor's
                    timeZone: "Asia/Kolkata",
                })
            );
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="border-t border-[var(--surface-border)] bg-[var(--surface)]">
            <div className="container flex flex-wrap items-center justify-center gap-x-6 gap-y-1 py-2.5 font-mono text-[11px] text-muted md:justify-between">
                <span className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    available for work · Bangalore, IN
                </span>
                <span suppressHydrationWarning className="tabular-nums">
                    {time && `local ${time} IST`}
                </span>
                <span>
                    {(mounted && resolvedTheme) || "system"} · Next.js · Tailwind
                </span>
            </div>
        </div>
    );
}
