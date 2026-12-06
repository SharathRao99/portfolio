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
                    <p className="mb-6 flex items-center gap-2 font-mono text-sm text-accent">
                        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
                        {heroData.title}
                    </p>
                    <h1 className="text-balance text-5xl font-bold leading-[1.04] tracking-tight md:text-7xl">
                        Full-stack systems, built to hold up in production.
                    </h1>
                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                        {heroData.description}
                    </p>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link href={heroData.ctaLink} className="btn-primary group">
                            {heroData.ctaText}
                            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                        </Link>
                        <Link href={personalInfo.contactLink} className="btn-ghost">
                            {navData.contactText}
                        </Link>
                    </div>
                </div>

                <div className="card min-w-0 p-6 font-mono text-sm leading-8 text-muted md:p-7">
                    <p className="mb-3 flex items-center justify-between text-xs">
                        <span>checkout.flow</span>
                        <span className="text-accent">ok</span>
                    </p>
                    {FLOW.map(([who, what], i) => (
                        <p key={i} className="whitespace-pre-wrap break-words">
                            <span className="inline-block w-20 text-accent">{who}</span>→ {what}
                        </p>
                    ))}
                    <p className="mt-2 border-t border-[var(--surface-border)] pt-3 text-foreground">
                        ✓ client only renders server data
                    </p>
                </div>
            </div>
        </section>
    );
}
