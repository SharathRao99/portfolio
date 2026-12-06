import Link from "next/link";
import { heroData, personalInfo, navData } from "@/lib/data";

const FLOW = [
    ["client", "request slot"],
    ["api", "price + stock check"],
    ["api", "hold slot, 20 min"],
    ["gateway", "charge"],
];

/** Static, server-rendered hero: nothing waits on hydration to be visible. */
export default function Hero() {
    return (
        <section className="container relative flex min-h-[calc(100dvh-9rem)] items-center py-10">
            <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="min-w-0">
                    <p className="enter-rise mb-6 flex items-center gap-2 font-mono text-sm text-accent">
                        <span className="relative flex h-2 w-2" aria-hidden><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
                        {heroData.title}
                    </p>
                    <h1 className="text-balance text-5xl font-bold leading-[1.04] tracking-tight md:text-7xl">
                        Full-stack systems, built to hold up in production.
                    </h1>
                    <p className="enter-rise mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl" style={{ "--enter-delay": "0.25s" } as React.CSSProperties}>
                        {heroData.description}
                    </p>
                    <div className="enter-rise mt-10 flex flex-wrap gap-4" style={{ "--enter-delay": "0.4s" } as React.CSSProperties}>
                        <Link href={heroData.ctaLink} className="btn-primary group">
                            {heroData.ctaText}
                            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                        </Link>
                        <Link href={personalInfo.contactLink} className="btn-ghost">
                            {navData.contactText}
                        </Link>
                    </div>
                </div>

                <div className="card enter-pop min-w-0 p-6 font-mono text-sm leading-8 text-muted md:p-7">
                    <p className="mb-3 flex items-center justify-between text-xs">
                        <span>checkout.flow</span>
                        <span className="text-accent">ok</span>
                    </p>
                    {FLOW.map(([who, what], i) => (
                        <p
                            key={i}
                            className="flow-line whitespace-pre-wrap break-words"
                            style={{ "--enter-delay": `${0.5 + i * 0.45}s` } as React.CSSProperties}
                        >
                            <span className="inline-block w-20 text-accent">{who}</span>→ {what}
                        </p>
                    ))}
                    <p
                        className="flow-line mt-2 border-t border-[var(--surface-border)] pt-3 text-foreground"
                        style={{ "--enter-delay": `${0.5 + FLOW.length * 0.45}s` } as React.CSSProperties}
                    >
                        <span className="text-accent">✓</span> client only renders server data
                        <span aria-hidden className="ml-1 inline-block h-4 w-[7px] translate-y-[3px] bg-accent animate-caret-blink" />
                    </p>
                </div>
            </div>
        </section>
    );
}
