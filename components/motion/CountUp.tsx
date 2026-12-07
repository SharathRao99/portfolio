"use client";
import { useEffect, useRef, useState } from "react";

/** Counts from `from` to `to` once when scrolled into view. Server-renders the final value. */
export default function CountUp({
    from,
    to,
    decimals = 1,
    suffix = "",
}: {
    from: number;
    to: number;
    decimals?: number;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [value, setValue] = useState(to);

    useEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf = 0;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                io.disconnect();
                const start = performance.now();
                const duration = 1400;
                const tick = (now: number) => {
                    const t = Math.min(1, (now - start) / duration);
                    const eased = 1 - Math.pow(1 - t, 3);
                    setValue(from + (to - from) * eased);
                    if (t < 1) raf = requestAnimationFrame(tick);
                };
                setValue(from);
                raf = requestAnimationFrame(tick);
            },
            { threshold: 0.6 }
        );
        io.observe(el);
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
        };
    }, [from, to]);

    return (
        <span ref={ref} className="tabular-nums">
            {value.toFixed(decimals)}
            {suffix}
        </span>
    );
}
