import AnimatedSection from "@/components/motion/AnimatedSection";
import RevealText from "@/components/motion/RevealText";
import GhostWord from "@/components/motion/GhostWord";
import { projectsPageData } from "@/lib/data";

const stats = [
    { value: String(projectsPageData.length), label: "Projects below" },
    { value: "3+", label: "Years of experience" },
    { value: "Web & Mobile", label: "End to end" },
];

export default function ProjectsHero() {
    return (
        <AnimatedSection className="relative py-10 md:py-16">
            <GhostWord word="Work" />
            <div className="container">
                <p className="eyebrow mb-5">Projects</p>
                <RevealText
                    as="h1"
                    text="Systems I've built and fixed"
                    className="max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl"
                />
                <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
                    Payments, bookings, e-signature flows and AI features, across client work at Zibtek, personal projects and my earlier work at Raw Conscious. Where a project was a team effort, I list only my own contributions.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="glass-light rounded-2xl px-5 py-4">
                            <p className="text-xl font-black leading-none text-gradient md:text-2xl">{stat.value}</p>
                            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-widest text-muted">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedSection>
    );
}
