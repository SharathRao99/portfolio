"use client";
import { motion, type Variants } from "framer-motion";
import RevealText from "@/components/motion/RevealText";
import GlowCard from "@/components/motion/GlowCard";
import ProjectFlow from "@/components/projects/ProjectFlow";
import type { ProjectData } from "@/lib/data";
import { slugify } from "@/lib/slug";

interface ProjectStructureProps extends ProjectData {
    index?: number;
}

const listStagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
};

const listItem: Variants = {
    hidden: { opacity: 0, x: -24 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring", stiffness: 200, damping: 24 },
    },
};

/**
 * One case study. The section id is the project's slug, so the home page
 * cards can link straight to it (/projects#zack-academy).
 */
export default function ProjectStructure({
    title,
    category,
    description,
    note,
    stack,
    links,
    flow,
    keyContributions,
    coreFeatures,
    index = 0,
}: ProjectStructureProps) {
    return (
        <section id={slugify(title)} className="mb-8 scroll-mt-28">
            <div className="container">
                <GlowCard contentClassName="p-0">
                    <div className="flex items-center gap-3 border-b border-[var(--surface-border)] px-6 py-3.5 font-mono text-xs text-muted">
                        <span className="text-accent">●</span>
                        <span className="truncate">{slugify(title)}.md</span>
                        <span className="ml-auto hidden sm:block">
                            case study {String(index + 1).padStart(2, "0")}
                        </span>
                    </div>

                    <div className="relative p-6 md:p-12 md:pt-10">
                        <p className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                            <span className="font-semibold text-accent">{category}</span>
                            {note && <span>· {note}</span>}
                        </p>
                        <RevealText
                            as="h2"
                            text={title}
                            className="text-3xl font-bold tracking-tight md:text-5xl"
                        />
                        <div className={flow ? "grid items-start gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12" : ""}>
                            <div className="min-w-0">
                                <motion.p
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ delay: 0.2, duration: 0.6 }}
                                    className="mt-6 max-w-3xl leading-relaxed text-muted"
                                >
                                    {description}
                                </motion.p>

                                <ul className="mt-6 flex flex-wrap gap-2">
                                    {stack.map((tech) => (
                                        <li key={tech} className="tag">
                                            {tech}
                                        </li>
                                    ))}
                                </ul>
                                {links && links.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                                        {links.map((l) => (
                                            <a
                                                key={l.href}
                                                href={l.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-mono text-sm text-accent underline-offset-4 hover:underline"
                                            >
                                                {l.label} ↗
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                            {flow && (
                                <div className="mt-2 min-w-0 lg:mt-6">
                                    <ProjectFlow flow={flow} />
                                </div>
                            )}
                        </div>

                        <div className="mt-10 grid gap-10 md:grid-cols-2">
                            <FeatureList
                                heading="Key Contributions"
                                items={keyContributions}
                                accent="from-cyan-400 to-indigo-400"
                            />
                            <FeatureList
                                heading="Core Features"
                                items={coreFeatures}
                                accent="from-indigo-400 to-fuchsia-400"
                            />
                        </div>
                    </div>
                </GlowCard>
            </div>
        </section>
    );
}

function FeatureList({
    heading,
    items,
    accent,
}: {
    heading: string;
    items: string[];
    accent: string;
}) {
    return (
        <div>
            <h3 className="mb-5 flex items-center gap-3 font-mono text-sm font-semibold">
                <span className="h-px w-8 bg-accent" />
                {heading}
            </h3>
            <motion.ul
                variants={listStagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="space-y-3"
            >
                {items.map((item, i) => (
                    <motion.li key={i} variants={listItem} className="flex items-start gap-3">
                        <span
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span className="leading-relaxed text-muted">{item}</span>
                    </motion.li>
                ))}
            </motion.ul>
        </div>
    );
}
