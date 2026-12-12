"use client";
import { motion, type Variants } from "framer-motion";
import type { ProjectData } from "@/lib/data";

const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } },
};

const line: Variants = {
    hidden: { opacity: 0, x: -8 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * A project's request flow drawn as a terminal card, matching the hero's
 * checkout.flow. It stands in for product screenshots, which can't be shown
 * for client work.
 */
export default function ProjectFlow({ flow }: { flow: NonNullable<ProjectData["flow"]> }) {
    return (
        <motion.figure
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="card min-w-0 p-6 font-mono text-sm leading-8 text-muted"
        >
            <figcaption className="mb-3 flex items-center justify-between text-xs">
                <span>{flow.file}</span>
                <span className="text-accent">ok</span>
            </figcaption>
            {flow.steps.map(([who, what], i) => (
                <motion.p key={i} variants={line} className="whitespace-pre-wrap break-words">
                    <span className="inline-block w-24 text-accent">{who}</span>→ {what}
                </motion.p>
            ))}
            <motion.p
                variants={line}
                className="mt-2 border-t border-[var(--surface-border)] pt-3 text-foreground"
            >
                <span className="text-accent">✓</span> {flow.result}
            </motion.p>
        </motion.figure>
    );
}
