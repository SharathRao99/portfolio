import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { stackGroups, skillsCardData } from "@/lib/data";

export default function SkillsCard() {
    return (
        <section id="skills" className="container py-20 md:py-28">
            <Reveal><p className="eyebrow mb-3">stack</p>
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-4xl font-bold tracking-tight md:text-5xl">What I reach for</h2>
                <Link href={skillsCardData.ctaLink} className="link-underline font-mono text-sm text-muted hover:text-foreground">
                    full skills →
                </Link>
            </div></Reveal>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                {stackGroups.map((g, gi) => (
                    <Reveal key={g.name} delay={gi * 0.1} className="border-t border-[var(--surface-border)] pt-5">
                        <h3 className="mb-4 font-semibold">{g.name}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {g.items.map((item) => (
                                <li key={item} className="tag">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
