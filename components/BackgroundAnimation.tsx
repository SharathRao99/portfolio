"use client";
import { useEffect, useRef } from "react";

const DOTS = "radial-gradient(circle, var(--dot, var(--surface-border)) 1px, transparent 1px)";

/**
 * Backdrop: a faint dot grid plus a second, accent-coloured copy of the same
 * grid that is only visible in a soft circle around the cursor. The pointer
 * position is written straight to CSS variables (no React state), throttled
 * to one update per frame (it also positions the spotlight inside hovered
 * `.card` elements), and skipped on touch and reduced-motion.
 */
export default function BackgroundAnimation() {
    const lit = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = lit.current;
        if (!el) return;
        if (!window.matchMedia("(hover: hover)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let raf = 0;
        let x = 0;
        let y = 0;
        let card: Element | null = null;
        const move = (e: PointerEvent) => {
            x = e.clientX;
            y = e.clientY;
            card = (e.target as Element | null)?.closest?.(".card") ?? null;
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                el.style.setProperty("--mx", `${x}px`);
                el.style.setProperty("--my", `${y}px`);
                el.style.opacity = "1";
                if (card) {
                    const r = card.getBoundingClientRect();
                    (card as HTMLElement).style.setProperty("--sx", `${x - r.left}px`);
                    (card as HTMLElement).style.setProperty("--sy", `${y - r.top}px`);
                }
            });
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => {
            window.removeEventListener("pointermove", move);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div
                className="absolute inset-0 opacity-60"
                style={{
                    backgroundImage: DOTS,
                    backgroundSize: "28px 28px",
                    maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
                }}
            />
            <div
                ref={lit}
                className="absolute inset-0 opacity-0 transition-opacity duration-500"
                style={
                    {
                        "--dot": "rgb(var(--acc-500) / 0.55)",
                        backgroundImage: DOTS,
                        backgroundSize: "28px 28px",
                        maskImage: "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), #000, transparent 70%)",
                        WebkitMaskImage:
                            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), #000, transparent 70%)",
                    } as React.CSSProperties
                }
            />
            <div
                className="absolute inset-x-0 top-0 h-[420px]"
                style={{ background: "radial-gradient(ellipse 50% 100% at 50% 0%, var(--glow-2), transparent 70%)" }}
            />
        </div>
    );
}
