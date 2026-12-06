import Link from "next/link";
import { homeCaseStudies, projectsCardData } from "@/lib/data";

export default function ProjectCard() {
    return (
        <section id="work" className="container py-20 md:py-28">
            <p className="eyebrow mb-3">selected work</p>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Case studies</h2>
                <Link href={projectsCardData.ctaLink} className="link-underline font-mono text-sm text-muted hover:text-foreground">
                    all projects →
                </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-6">
                {homeCaseStudies.map((c, i) => {
                    if (c.metric) {
                        return (
                            <div
                                key={i}
                                className="flex min-w-0 flex-col justify-between gap-8 rounded-2xl bg-accent p-8 text-[var(--on-accent)] md:col-span-2"
                            >
                                <p className="font-mono text-xs">{c.metric.label}</p>
                                <p className="text-5xl font-bold leading-none tracking-tight">{c.metric.value}</p>
                            </div>
                        );
                    }
                    return (
                        <Link
                            key={i}
                            href="/projects"
                            className={`card group min-w-0 p-8 transition-colors duration-200 hover:border-accent/60 ${
                                c.wide ? (i === homeCaseStudies.length - 1 ? "md:col-span-6" : "md:col-span-4") : "md:col-span-2"
                            }`}
                        >
                            <p className="mb-3 font-mono text-xs text-muted">{c.tag}</p>
                            <h3 className="mb-3 text-2xl font-bold tracking-tight">{c.title}</h3>
                            <p className="max-w-xl leading-relaxed text-muted">{c.line}</p>
                            {c.proof && <p className="mt-5 font-mono text-xs text-accent">{c.proof}</p>}
                            {c.flow && (
                                <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
                                    {c.flow.map((step, j) => (
                                        <span key={step} className="contents">
                                            <span
                                                className={`rounded-md border px-3 py-2 ${
                                                    j === c.flow!.length - 1
                                                        ? "border-accent text-accent"
                                                        : "border-[var(--surface-border)] text-muted"
                                                }`}
                                            >
                                                {step}
                                            </span>
                                            {j < c.flow!.length - 1 && (
                                                <span aria-hidden className="text-accent">→</span>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
