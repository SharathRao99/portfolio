"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Scroll reveal: fade + 18px rise, once. Content is visible by default and
 * only hidden after mount when it starts below the fold, so there is no
 * blank flash above the fold and nothing is lost without JS or with
 * prefers-reduced-motion.
 */
export default function Reveal({
    children,
    className = "",
    delay = 0,
    as: Tag = "div",
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    as?: "div" | "li" | "section";
}) {
    const ref = useRef<HTMLElement>(null);
    const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

        setState("hidden");
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setState("shown");
                    io.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <Tag
            ref={ref as any}
            data-reveal-state={state === "idle" ? undefined : state}
            style={{ "--reveal-delay": `${delay}s` } as React.CSSProperties}
            className={className}
        >
            {children}
        </Tag>
    );
}
